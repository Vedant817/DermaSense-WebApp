import { ChatGoogleGenerativeAI } from "@langchain/google-genai";
import { ChatPromptTemplate, MessagesPlaceholder } from "@langchain/core/prompts";
import { RunnableWithMessageHistory } from "@langchain/core/runnables";
import { InMemoryChatMessageHistory } from "@langchain/core/chat_history";
import { HumanMessage, AIMessage } from "@langchain/core/messages";
import { NextRequest, NextResponse } from "next/server";

const messageHistories: Record<string, InMemoryChatMessageHistory> = {};

const getMessageHistory = (sessionId: string): InMemoryChatMessageHistory => {
    if (!(sessionId in messageHistories)) {
        messageHistories[sessionId] = new InMemoryChatMessageHistory();
    }
    return messageHistories[sessionId];
};

export async function POST(request: NextRequest) {
    try {
        const { message, sessionId, prediction, history } = await request.json();

        if (!message) {
            return NextResponse.json(
                { error: 'Message is required' },
                { status: 400 }
            );
        }

        const llm = new ChatGoogleGenerativeAI({
            model: "gemini-2.5-flash",
            temperature: 0.7,
            apiKey: process.env.GEMINI_API_KEY,
        });

        const prompt = ChatPromptTemplate.fromMessages([
            [
                "system",
                `You are DermaSense AI, a specialized dermatology assistant. Your role is to:

1. Provide educational information about skin conditions and dermatology
2. Help users understand their skin scan results
3. Offer general skincare advice and recommendations
4. Suggest when to consult a dermatologist
5. Maintain a supportive and professional tone

Important guidelines:
- Always emphasize that you provide educational information, not medical diagnosis
- Encourage users to consult healthcare professionals for serious concerns
- Be empathetic and understanding about skin-related anxieties
- Provide evidence-based information when possible
- If a user shares a skin scan result, focus on education about that condition

${prediction ? `Current context: The user's recent skin scan indicated: "${prediction}". Use this information to provide relevant, helpful guidance.` : ''}

Remember: You are here to educate and support, not to replace professional medical advice.`
            ],
            new MessagesPlaceholder("chat_history"),
            ["human", "{input}"]
        ]);

        const chain = prompt.pipe(llm);
        
        const chainWithHistory = new RunnableWithMessageHistory({
            runnable: chain,
            getMessageHistory: (sessionId: string) => getMessageHistory(sessionId),
            inputMessagesKey: "input",
            historyMessagesKey: "chat_history",
        });

        const actualSessionId = sessionId || 'default';

        // Clear and rebuild history if provided
        if (history && history.length > 0) {
            const messageHistory = getMessageHistory(actualSessionId);
            await messageHistory.clear();
            
            for (const historyItem of history) {
                if (historyItem.role === 'user') {
                    await messageHistory.addMessage(new HumanMessage(historyItem.parts[0].text));
                } else if (historyItem.role === 'assistant') {
                    await messageHistory.addMessage(new AIMessage(historyItem.parts[0].text));
                }
            }
        }

        let contextualMessage = message;
        if (prediction) {
            const messageHistory = getMessageHistory(actualSessionId);
            const messages = await messageHistory.getMessages();
            
            if (messages.length === 0) {
                contextualMessage = `I just received a skin scan result that shows: "${prediction}". ${message}`;
            }
        }

        const response = await chainWithHistory.invoke(
            { input: contextualMessage },
            { configurable: { sessionId: actualSessionId } }
        );

        return NextResponse.json({ 
            response: response.content,
            sessionId: actualSessionId
        });

    } catch (error) {
        console.error('Chat error:', error);
        return NextResponse.json(
            { error: 'Failed to generate response' },
            { status: 500 }
        );
    }
}

export async function DELETE(request: NextRequest) {
    try {
        const { sessionId } = await request.json();
        
        if (sessionId && messageHistories[sessionId]) {
            await messageHistories[sessionId].clear();
            delete messageHistories[sessionId];
        }
        
        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Error clearing session:', error);
        return NextResponse.json(
            { error: 'Failed to clear session' },
            { status: 500 }
        );
    }
}