/* eslint-disable @typescript-eslint/no-unused-vars */
'use client'
import Link from 'next/link'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'
import { Shield, Send, MessageSquare, Trash2, Plus } from 'lucide-react'
import { useUser } from '../../hooks/useUser'
import { useRouter } from 'next/navigation'
import { useState, useEffect, useRef } from 'react'
import ReactMarkdown from "react-markdown";
import { useToast } from '@/hooks/use-toast'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { ScrollArea } from '@/components/ui/scroll-area'
import { useChatbot, ChatMessage } from '@/contexts/ChatbotContext'

export default function ChatbotPage() {
    const { user, loading } = useUser();
    const router = useRouter();
    const { toast } = useToast();
    const { currentSession, allSessions, startNewSession, addMessage, clearCurrentSession, loadSession } = useChatbot();
    const [isLoggingOut, setIsLoggingOut] = useState(false);
    const [inputMessage, setInputMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    console.log('Current session messages:', currentSession?.messages);
    console.log('All sessions:', allSessions);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [currentSession?.messages]);

    const handleLogout = async () => {
        try {
            setIsLoggingOut(true)
            const response = await fetch('/api/auth/logout', {
                method: 'POST',
                credentials: 'include'
            })

            if (response.ok) {
                router.push('/login')
                toast({
                    title: "Logged out successfully",
                    description: "You have been logged out.",
                })
            } else {
                console.error('Logout failed')
                toast({
                    title: "Logout failed",
                    description: "There was an error logging you out.",
                    variant: "destructive",
                })
            }
        } catch (error) {
            console.error('Logout error:', error)
            toast({
                title: "Logout error",
                description: "An unexpected error occurred during logout.",
                variant: "destructive",
            })
        } finally {
            setIsLoggingOut(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!inputMessage.trim() || isLoading) return;
    
        setIsLoading(true);
    
        const userMessage: ChatMessage = {
            role: 'user',
            content: inputMessage,
            timestamp: Date.now()
        };
    
        const currentInput = inputMessage;
        setInputMessage('');
    
        let sessionPrediction: string | undefined;
        let isNewSessionWithPrediction = false;
        let activeSession = currentSession;
    
        if (!currentSession) {
            const predictionFromStorage = sessionStorage.getItem('chatPrediction');
            if (predictionFromStorage) {
                sessionPrediction = predictionFromStorage;
                isNewSessionWithPrediction = true;
                sessionStorage.removeItem('chatPrediction');
            }
            
            activeSession = startNewSession(sessionPrediction, [userMessage]);
        } else {
            addMessage(userMessage);
            activeSession = {
                ...currentSession,
                messages: [...currentSession.messages, userMessage],
                lastUpdated: Date.now()
            };
        }
    
        try {
            const historyForAPI = activeSession.messages.map(msg => ({
                role: msg.role === 'user' ? 'user' : 'assistant',
                parts: [{ text: msg.content }]
            }));
    
            console.log('Sending history to API:', historyForAPI);
    
            if (isNewSessionWithPrediction && sessionPrediction) {
                const initialAiMessageContent = `Hello! I just received a skin scan result that shows: "${sessionPrediction}". Can you help me understand what this means and provide information about this condition?`;
                const initialAiResponse = await fetch('/api/chatbot', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ 
                        message: initialAiMessageContent,
                        sessionId: activeSession.id,
                        prediction: sessionPrediction,
                        history: historyForAPI
                    }),
                });
    
                if (!initialAiResponse.ok) {
                    throw new Error('Failed to initialize chatbot with prediction context');
                }
                const initialAiData = await initialAiResponse.json();
                addMessage({
                    role: 'assistant',
                    content: initialAiData.response,
                    timestamp: Date.now()
                });
            }
    
            const response = await fetch('/api/chatbot', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ 
                    message: currentInput,
                    sessionId: activeSession.id,
                    prediction: activeSession.prediction,
                    history: historyForAPI
                }),
            });
    
            if (!response.ok) {
                throw new Error('Failed to get response');
            }
    
            const data = await response.json();
    
            const aiMessage: ChatMessage = {
                role: 'assistant',
                content: data.response,
                timestamp: Date.now()
            };
            addMessage(aiMessage);
    
        } catch (error) {
            console.error('Chat error:', error);
            const errorMessage: ChatMessage = {
                role: 'assistant',
                content: 'Sorry, I encountered an error. Please try again.',
                timestamp: Date.now()
            };
            addMessage(errorMessage);
            toast({
                title: "Chat error",
                description: "Failed to get a response from the AI assistant.",
                variant: "destructive",
            });
        } finally {
            setIsLoading(false);
        }
    };

    const handleNewChat = () => {
        startNewSession();
    };

    const handleClearSession = async () => {
        if (currentSession) {
            try {
                await fetch('/api/chatbot', {
                    method: 'DELETE',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ sessionId: currentSession.id }),
                });
            } catch (error) {
                console.error('Error clearing backend session:', error);
            }
        }
        clearCurrentSession();
    };

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <div className="text-center">
                    <p className="text-lg">Loading...</p>
                </div>
            </div>
        )
    }

    if (!user) {
        router.push('/login')
        return null
    }

    return (
        <div className="flex flex-col min-h-screen">
            <header className="px-4 lg:px-6 h-14 flex items-center">
                <Link className="flex items-center justify-center" href="/">
                    <Shield className="h-6 w-6" />
                    <span className="ml-2 text-lg font-bold">DermaSense</span>
                </Link>
                <nav className="ml-auto flex items-center gap-4 sm:gap-6">
                    <span className="text-sm text-gray-600">
                        Welcome, {user.name}
                    </span>
                    <Link className="text-sm font-medium hover:underline underline-offset-4" href="/dashboard">
                        Dashboard
                    </Link>
                    <Button
                        variant="outline"
                        onClick={handleLogout}
                        disabled={isLoggingOut}
                    >
                        {isLoggingOut ? 'Logging out...' : 'Logout'}
                    </Button>
                </nav>
            </header>
            <main className="flex-1 py-2 px-4 bg-gray-50 flex items-center justify-center">
                <div className="max-w-4xl w-full mx-auto shadow-lg rounded-lg overflow-hidden bg-white p-8 flex flex-col h-[calc(100vh-5rem)]">
                    <div className="flex justify-between items-center mb-8 flex-shrink-0">
                        <div className="space-y-2 text-center flex-1">
                            <h1 className="text-3xl font-bold">
                                DermaSense AI Assistant
                            </h1>
                            <p className="text-gray-500">
                                {currentSession?.prediction
                                    ? `Discussing: ${currentSession.prediction}`
                                    : "Ask anything about skin health and dermatology"
                                }
                            </p>
                        </div>
                        <div className="flex gap-2">
                            <Button
                                variant="outline"
                                size="sm"
                                onClick={handleNewChat}
                                className="flex items-center gap-2"
                            >
                                <Plus className="h-4 w-4" />
                                New Chat
                            </Button>
                            {currentSession && (
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={handleClearSession}
                                    className="flex items-center gap-2"
                                >
                                    <Trash2 className="h-4 w-4" />
                                    Clear
                                </Button>
                            )}
                            {allSessions.length > 1 && (
                                <select
                                    className="px-3 py-1 text-sm border border-gray-300 rounded-md bg-white"
                                    value={currentSession?.id || ''}
                                    onChange={(e) => {
                                        if (e.target.value) {
                                            loadSession(e.target.value);
                                            
                                        }
                                    }}
                                >
                                    <option value="">Select Session</option>
                                    {allSessions.map((session) => (
                                        <option key={session.id} value={session.id}>
                                            {session.prediction
                                                ? `${session.prediction.substring(0, 30)}...`
                                                : `Chat ${new Date(session.createdAt).toLocaleDateString()}`
                                            }
                                        </option>
                                    ))}
                                </select>
                            )}
                        </div>
                    </div>

                    <Card className="flex-1 flex flex-col min-h-0">
                        <CardContent className="flex-1 flex flex-col p-0 min-h-0">
                            <ScrollArea className="flex-1 p-4 min-h-0">
                                <div className='p-4'>
                                {!currentSession || currentSession.messages.length === 0 ? (
                                    <div className="text-center text-gray-500 mt-20">
                                        <MessageSquare className="h-16 w-16 mx-auto mb-4 opacity-50" />
                                        <p className="text-lg mb-2">Welcome to DermaSense AI!</p>
                                        <p>Start a conversation about skin health, or ask about your recent scan results.</p>
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        {currentSession.messages.map((message, index) => (
                                            <div
                                                key={index}
                                                className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'} items-start gap-3`}
                                            >
                                                {message.role === 'assistant' && (
                                                    <Avatar>
                                                        <AvatarImage src="/placeholder-avatar.jpg" alt="AI Avatar" />
                                                        <AvatarFallback className="bg-blue-500 text-white">DS</AvatarFallback>
                                                    </Avatar>
                                                )}
                                                <div
                                                    className={`max-w-[70%] rounded-lg p-3 ${message.role === 'user'
                                                        ? 'bg-blue-500 text-white'
                                                        : 'bg-gray-100 text-gray-900'
                                                        }`}
                                                >
                                                    <ReactMarkdown className="prose prose-sm max-w-none">
                                                        {message.content}
                                                    </ReactMarkdown>
                                                </div>
                                                {message.role === 'user' && (
                                                    <Avatar>
                                                        <AvatarFallback>{user.name ? user.name.charAt(0) : 'U'}</AvatarFallback>
                                                    </Avatar>
                                                )}
                                            </div>
                                        ))}
                                        {isLoading && (
                                            <div className="flex justify-start items-start gap-3">
                                                <Avatar>
                                                    <AvatarFallback className="bg-blue-500 text-white">DS</AvatarFallback>
                                                </Avatar>
                                                <div className="bg-gray-100 text-gray-900 rounded-lg p-3">
                                                    <div className="flex space-x-1">
                                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                                                        <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                        <div ref={messagesEndRef} />
                                    </div>
                                )}
                                </div>
                            </ScrollArea>
                        </CardContent>
                        <div className="p-4 border-t">
                            <form onSubmit={handleSubmit} className="flex gap-2">
                                <Input
                                    type="text"
                                    placeholder="Type your message here..."
                                    className="flex-1"
                                    value={inputMessage}
                                    onChange={(e) => setInputMessage(e.target.value)}
                                    disabled={isLoading}
                                />
                                <Button
                                    type="submit"
                                    disabled={isLoading || !inputMessage.trim()}
                                    className="flex items-center gap-2"
                                >
                                    {isLoading ? 'Sending...' : (
                                        <>
                                            <Send className="h-4 w-4" />
                                            Send
                                        </>
                                    )}
                                </Button>
                            </form>
                        </div>
                    </Card>
                </div>
            </main>
        </div>
    )
}