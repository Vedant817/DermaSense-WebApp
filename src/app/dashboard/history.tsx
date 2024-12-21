'use client'
import { useState, useEffect, useCallback, forwardRef, use } from 'react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { useToast } from "@/hooks/use-toast"
import { useUser } from '@/hooks/useUser'

interface HistoryItem {
    _id: string
    name: string
    response: string
    imageUrl: string
    createdAt: string
}

interface HistoryProps {
    latestResponse: string | null
    latestImageUrl: string | null
}

export function History() {
    const [history, setHistory] = useState<HistoryItem[]>([])
    const { user } = useUser()
    const { toast } = useToast()

    useEffect(() => {
        if(user){
            fetchHistory(user._id)
        }
    }, [user])

    const fetchHistory = async (userId: string) => {
        try {
            const res = await fetch(`/api/history?userId=${userId}`)
            if (!res.ok) {
                throw new Error('Failed to fetch history')
            }
            const data = await res.json()
            setHistory(data)
        } catch (error) {
            console.error('Error fetching history:', error)
            toast({
                title: "Error",
                description: "Failed to fetch history. Please try again.",
                variant: "destructive",
            })
        }
    }

    const addNewHistoryItem = useCallback((newItem: HistoryItem) => {
        setHistory((prevHistory) => [newItem, ...prevHistory]) // Add the new item at the top
    }, [])


    return (
        <div className="border p-4 rounded-lg">
            <h2 className="text-xl font-semibold mb-2">History</h2>
            
            <Accordion type="single" collapsible className="w-full">
                {history.map((item) => (
                    <AccordionItem key={item._id} value={item._id}>
                        <AccordionTrigger>{item.name}</AccordionTrigger>
                        <AccordionContent>
                            <img src={item.imageUrl} alt={item.name} width={200} height={200} className='rounded-lg mb-4' />
                            <p>{item.response}</p>
                            <p className="text-sm text-gray-500 mt-2">Created at: {new Date(item.createdAt).toLocaleString()}</p>
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </div>
    )
}

