/* eslint-disable @typescript-eslint/no-unused-vars */
'use client'
import { useUser } from '../../hooks/useUser'
import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from "../../components/ui/button"
import { Input } from "../../components/ui/input"
import { Shield, XCircle } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { useToast } from '@/hooks/use-toast'
import { useChatbot } from '@/contexts/ChatbotContext'

export default function DashboardPage() {
    const { user, loading } = useUser()
    const { startNewSession } = useChatbot()
    const [selectedImage, setSelectedImage] = useState<File | null>(null)
    const [previewUrl, setPreviewUrl] = useState<string | null>(null)
    const [response, setResponse] = useState<string | null>(null)
    const [isLoading, setIsLoading] = useState(false)
    const [isLoggingOut, setIsLoggingOut] = useState(false)
    const [predictionForChat, setPredictionForChat] = useState<string | null>(null)
    const router = useRouter()
    const { toast } = useToast()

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
            setIsLoggingOut(false)
        }
    }

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            setSelectedImage(file)
            setPreviewUrl(URL.createObjectURL(file))
            setResponse(null)
        }
    }

    const handleClearImage = () => {
        setSelectedImage(null)
        setPreviewUrl(null)
        setResponse(null)
        setPredictionForChat(null)
        const fileInput = document.getElementById('image-upload') as HTMLInputElement
        if (fileInput) {
            fileInput.value = ''
        }
    }

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (!selectedImage) {
            toast({
                title: "No image selected",
                description: "Please select an image to analyze.",
                variant: "destructive",
            })
            return
        }

        setIsLoading(true)
        const formData = new FormData()
        formData.append('image', selectedImage)

        try {
            const res = await fetch('/api/analyze-image', {
                method: 'POST',
                body: formData,
                credentials: 'include'
            })

            if (!res.ok) {
                throw new Error('Failed to analyze image')
            }

            const data = await res.json()
            const prediction = data.result.prediction
            setResponse(prediction)
            setPredictionForChat(prediction)
            toast({
                title: "Analysis successful",
                description: "Image analysis completed.",
            })
        } catch (error) {
            console.error('Error uploading image:', error)
            setResponse('Error processing image. Please try again.')
            setPredictionForChat(null)
            toast({
                title: "Analysis failed",
                description: "There was an error processing your image.",
                variant: "destructive",
            })
        } finally {
            setIsLoading(false)
        }
    }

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
                    <Link className="text-sm font-medium hover:underline underline-offset-4" href="/chatbot">
                        Chatbot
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
            <main className="flex-1 py-12 px-4 bg-gray-50 flex items-center justify-center">
                <div className="max-w-4xl w-full mx-auto shadow-lg rounded-lg overflow-hidden bg-white p-8">
                    <div className="space-y-2 text-center mb-8">
                        <h1 className="text-3xl font-bold">
                            Welcome to Your Dashboard, {user.name}
                        </h1>
                        <p className="text-gray-500">Here you can manage your skin scans and view your history.</p>
                    </div>
                    <div className="grid gap-6 mt-6">
                        <Card>
                            <CardHeader>
                                <CardTitle>Upload New Scan</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <Input id="image-upload" type="file" accept="image/*" onChange={handleImageChange} />
                                    {previewUrl && (
                                        <div className="mt-4 relative w-fit">
                                            <Image src={previewUrl} alt="Preview" width={200} height={200} className="rounded-lg border" />
                                            <Button
                                                type="button"
                                                variant="destructive"
                                                size="icon"
                                                className="absolute -top-2 -right-2 rounded-full h-6 w-6"
                                                onClick={handleClearImage}
                                            >
                                                <XCircle className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    )}
                                    <Button type="submit" disabled={!selectedImage || isLoading}>
                                        {isLoading ? 'Processing...' : 'Analyze Image'}
                                    </Button>
                                </form>
                            </CardContent>
                        </Card>
                        {response && (
                            <Card>
                                <CardHeader>
                                    <CardTitle>Analysis Result</CardTitle>
                                </CardHeader>
                                <CardContent className="flex flex-col gap-4">
                                    <p>{response}</p>
                                    {predictionForChat && (
                                        <Button
                                            className="w-full bg-blue-500 hover:bg-blue-600"
                                            onClick={() => {
                                                startNewSession(predictionForChat);
                                                router.push('/chatbot');
                                            }}
                                        >
                                            Learn More & Chat
                                        </Button>
                                    )}
                                </CardContent>
                            </Card>
                        )}
                    </div>
                </div>
            </main>
        </div>
    )
}