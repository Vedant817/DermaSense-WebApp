'use client'
import Link from 'next/link'
import { Button } from '../../components/ui/button'
import { Input } from '../../components/ui/input'
import { Shield, Send } from 'lucide-react'
import { useUser } from '../../hooks/useUser'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import ReactMarkdown from "react-markdown";

interface ChatMessage {
    role: 'user' | 'assistant';
    content: string;
}

export default function ChatbotPage() {
    const { user, loading } = useUser();
    const router = useRouter();
    const [isLoggingOut, setIsLoggingOut] = useState(false);
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [inputMessage, setInputMessage] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleLogout = async () => {
        try {
            setIsLoggingOut(true)
            const response = await fetch('/api/auth/logout', {
                method: 'POST',
                credentials: 'include'
            })

            if (response.ok) {
                router.push('/login')
            } else {
                console.error('Logout failed')
            }
        } catch (error) {
            console.error('Logout error:', error)
        } finally {
            setIsLoggingOut(false)
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!inputMessage.trim() || isLoading) return;

        try {
            setIsLoading(true);
            // Add user message to chat
            const userMessage: ChatMessage = {
                role: 'user',
                content: inputMessage
            };
            setMessages(prev => [...prev, userMessage]);
            setInputMessage('');

            // Send message to API
            const response = await fetch('/api/chatbot', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ message: inputMessage }),
            });

            if (!response.ok) {
                throw new Error('Failed to get response');
            }

            const data = await response.json();

            // Add AI response to chat
            const aiMessage: ChatMessage = {
                role: 'assistant',
                content: data.response
            };
            setMessages(prev => [...prev, aiMessage]);

        } catch (error) {
            console.error('Chat error:', error);
            // Add error message to chat
            const errorMessage: ChatMessage = {
                role: 'assistant',
                content: 'Sorry, I encountered an error. Please try again.'
            };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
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
            <main className="flex-1 py-12 px-4">
                <div className="container mx-auto ">
                    <h1 className="text-3xl font-bold mb-6">
                        Chat with AI Assistant, {user.name}
                    </h1>
                    <div className="border rounded-lg p-4 h-[400px] mb-4 overflow-y-auto">
                        {messages.length === 0 ? (
                            <p className="text-center text-gray-500 mt-20">
                                Start a conversation with our AI assistant!
                            </p>
                        ) : (
                            <div className="space-y-4">
                                {messages.map((message, index) => (
                                    <div
                                        key={index}
                                        className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'
                                            }`}
                                    >
                                        <div
                                            className={`max-w-[100%] rounded-lg p-3 ${message.role === 'user'
                                                ? 'bg-blue-500 text-white'
                                                : 'bg-gray-100 text-gray-900'
                                                }`}
                                        >
                                            <ReactMarkdown>
                                                {message.content}
                                            </ReactMarkdown>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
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
            </main>
        </div>
    )
}