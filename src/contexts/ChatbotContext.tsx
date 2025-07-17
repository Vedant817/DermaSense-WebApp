'use client'
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface ChatMessage {
    role: 'user' | 'assistant';
    content: string;
    timestamp: number;
}

export interface ChatSession {
    id: string;
    messages: ChatMessage[];
    prediction?: string;
    createdAt: number;
    lastUpdated: number;
}

interface ChatbotContextType {
    currentSession: ChatSession | null;
    allSessions: ChatSession[];
    startNewSession: (prediction?: string) => void;
    addMessage: (message: ChatMessage) => void;
    clearCurrentSession: () => void;
    loadSession: (sessionId: string) => void;
    deleteSession: (sessionId: string) => void;
}

const ChatbotContext = createContext<ChatbotContextType | undefined>(undefined);

export const useChatbot = () => {
    const context = useContext(ChatbotContext);
    if (context === undefined) {
        throw new Error('useChatbot must be used within a ChatbotProvider');
    }
    return context;
};

interface ChatbotProviderProps {
    children: ReactNode;
}

const STORAGE_KEYS = {
    CURRENT_SESSION: 'dermasense_current_session',
    ALL_SESSIONS: 'dermasense_all_sessions'
};

export const ChatbotProvider: React.FC<ChatbotProviderProps> = ({ children }) => {
    const [currentSession, setCurrentSession] = useState<ChatSession | null>(null);
    const [allSessions, setAllSessions] = useState<ChatSession[]>([]);
    const [isInitialized, setIsInitialized] = useState(false);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            try {
                const storedCurrentSession = sessionStorage.getItem(STORAGE_KEYS.CURRENT_SESSION);
                const storedAllSessions = sessionStorage.getItem(STORAGE_KEYS.ALL_SESSIONS);

                if (storedCurrentSession) {
                    const parsedSession = JSON.parse(storedCurrentSession);
                    setCurrentSession(parsedSession);
                }

                if (storedAllSessions) {
                    const parsedSessions = JSON.parse(storedAllSessions);
                    setAllSessions(parsedSessions);
                }

                const predictionFromStorage = sessionStorage.getItem('chatPrediction');
                if (predictionFromStorage && (!storedCurrentSession || !JSON.parse(storedCurrentSession).prediction)) {
                    const newSession: ChatSession = {
                        id: `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
                        messages: [],
                        prediction: predictionFromStorage,
                        createdAt: Date.now(),
                        lastUpdated: Date.now(),
                    };
                    setCurrentSession(newSession);
                    setAllSessions(prev => [newSession, ...prev]);
                    sessionStorage.removeItem('chatPrediction');
                }
            } catch (error) {
                console.error('Error loading chatbot data from sessionStorage:', error);
                sessionStorage.removeItem(STORAGE_KEYS.CURRENT_SESSION);
                sessionStorage.removeItem(STORAGE_KEYS.ALL_SESSIONS);
            }
            setIsInitialized(true);
        }
    }, []);

    useEffect(() => {
        if (isInitialized && typeof window !== 'undefined') {
            if (currentSession) {
                sessionStorage.setItem(STORAGE_KEYS.CURRENT_SESSION, JSON.stringify(currentSession));
            } else {
                sessionStorage.removeItem(STORAGE_KEYS.CURRENT_SESSION);
            }
        }
    }, [currentSession, isInitialized]);

    useEffect(() => {
        if (isInitialized && typeof window !== 'undefined' && allSessions.length > 0) {
            sessionStorage.setItem(STORAGE_KEYS.ALL_SESSIONS, JSON.stringify(allSessions));
        }
    }, [allSessions, isInitialized]);

    const generateSessionId = () => {
        return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    };

    const startNewSession = (prediction?: string) => {
        const newSession: ChatSession = {
            id: generateSessionId(),
            messages: [],
            prediction,
            createdAt: Date.now(),
            lastUpdated: Date.now(),
        };

        setCurrentSession(newSession);
        setAllSessions(prev => [newSession, ...prev]);
    };

    const addMessage = (message: ChatMessage) => {
        if (!currentSession) return;

        const updatedSession = {
            ...currentSession,
            messages: [...currentSession.messages, message],
            lastUpdated: Date.now(),
        };

        setCurrentSession(updatedSession);
        setAllSessions(prev => 
            prev.map(session => 
                session.id === currentSession.id ? updatedSession : session
            )
        );
    };

    const clearCurrentSession = () => {
        if (currentSession) {
            setAllSessions(prev => prev.filter(s => s.id !== currentSession.id));
        }
        setCurrentSession(null);
        if (typeof window !== 'undefined') {
            sessionStorage.removeItem(STORAGE_KEYS.CURRENT_SESSION);
        }
    };

    const loadSession = (sessionId: string) => {
        const session = allSessions.find(s => s.id === sessionId);
        if (session) {
            setCurrentSession(session);
        }
    };

    const deleteSession = (sessionId: string) => {
        setAllSessions(prev => prev.filter(s => s.id !== sessionId));
        if (currentSession?.id === sessionId) {
            setCurrentSession(null);
        }
    };

    return (
        <ChatbotContext.Provider value={{
            currentSession,
            allSessions,
            startNewSession,
            addMessage,
            clearCurrentSession,
            loadSession,
            deleteSession,
        }}>
            {children}
        </ChatbotContext.Provider>
    );
};