'use client'

import { useState, useEffect } from 'react'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import Image from 'next/image'
import { useToast } from "@/hooks/use-toast"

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

export function History({ latestResponse, latestImageUrl }: HistoryProps) {
    const [history, setHistory] = useState<HistoryItem[]>([])
    const [newItemName, setNewItemName] = useState('')
    const { toast } = useToast()

    useEffect(() => {
        fetchHistory()
    }, [])

    const fetchHistory = async () => {
        try {
            const res = await fetch('/api/history')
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

    const saveToHistory = async () => {
        if (!newItemName || !latestResponse || !latestImageUrl) return

        try {
            const res = await fetch('/api/history', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ name: newItemName, response: latestResponse, imageUrl: latestImageUrl }),
            })
            if (!res.ok) {
                throw new Error('Failed to save history')
            }
            setNewItemName('')
            fetchHistory()
            toast({
                title: "Success",
                description: "History entry saved successfully.",
            })
        } catch (error) {
            console.error('Error saving to history:', error)
            toast({
                title: "Error",
                description: "Failed to save history. Please try again.",
                variant: "destructive",
            })
        }
    }

    return (
        <div className="border p-4 rounded-lg">
            <h2 className="text-xl font-semibold mb-2">History</h2>
            {latestResponse && latestImageUrl && (
                <div className="flex space-x-2 mb-4">
                    <Input
                        type="text"
                        placeholder="Enter a name for this scan"
                        value={newItemName}
                        onChange={(e) => setNewItemName(e.target.value)}
                    />
                    <Button onClick={saveToHistory}>Save</Button>
                </div>
            )}
            <Accordion type="single" collapsible className="w-full">
                {history.map((item) => (
                    <AccordionItem key={item._id} value={item._id}>
                        <AccordionTrigger>{item.name}</AccordionTrigger>
                        <AccordionContent>
                            <Image src={item.imageUrl} alt={item.name} width={200} height={200} className="rounded-lg mb-4" />
                            <p>{item.response}</p>
                            <p className="text-sm text-gray-500 mt-2">Created at: {new Date(item.createdAt).toLocaleString()}</p>
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
        </div>
    )
}

