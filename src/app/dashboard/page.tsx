'use client'
import { useUser } from '../../hooks/useUser'
import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Button } from "../../components/ui/button"
import { Input } from "../../components/ui/input"
import { Shield } from 'lucide-react'
import { History } from './history'
import { useRouter } from 'next/navigation'

export default function DashboardPage() {
    const { user, loading } = useUser()
    const [selectedImage, setSelectedImage] = useState<File | null>(null)
    const [previewUrl, setPreviewUrl] = useState<string | null>(null)
    const [response, setResponse] = useState<string | null>(null)
    const [imageUrl, setImageUrl] = useState<string | null>(null)
    const [isLoading, setIsLoading] = useState(false)
    const [isLoggingOut, setIsLoggingOut] = useState(false)
    const [historyName, setHistoryName] = useState<string>('')
    const [isSavingHistory, setIsSavingHistory] = useState(false)
    const router = useRouter()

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

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            setSelectedImage(file)
            setPreviewUrl(URL.createObjectURL(file))
        }
    }

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        if (!selectedImage) return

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
            setResponse(data.result.prediction)
        } catch (error) {
            console.error('Error uploading image:', error)
            setResponse('Error processing image. Please try again.')
        } finally {
            setIsLoading(false)
        }
    }

    const handleSaveHistory = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!selectedImage || !response || !historyName || !user) return;

        setIsSavingHistory(true);

        try {
            // First upload the image to Cloudinary
            const imageFormData = new FormData();
            imageFormData.append('file', selectedImage);

            const uploadRes = await fetch('/api/image', {
                method: 'POST',
                body: imageFormData,
            });

            if (!uploadRes.ok) {
                throw new Error('Failed to upload image');
            }

            const uploadData = await uploadRes.json();
            const imageUrl = uploadData.imgUrl;

            // Now save the history entry with the image URL
            const historyRes = await fetch('/api/history', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include',
                body: JSON.stringify({
                    userId: user._id,
                    name: historyName,
                    imageUrl: imageUrl,
                    response: response
                }),
            });

            if (!historyRes.ok) {
                throw new Error('Failed to save history');
            }

            // const newHistoryItem = await historyRes.json()
            // addNewHistoryItem(newHistoryItem)

            // Clear the form and show success
            setHistoryName('');
            setSelectedImage(null);
            setPreviewUrl(null);
            setResponse(null);
            setImageUrl(null);

            // Optionally refresh the history component
            // If you have a refresh function in the History component, call it here

        } catch (error) {
            console.error('Error saving history:', error);
            // You might want to show an error message to the user here
        } finally {
            setIsSavingHistory(false);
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

    // Redirect if not authenticated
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
            <main className="flex-1 py-12 px-4">
                <div className="container mx-auto">
                    <h1 className="text-3xl font-bold mb-6">
                        Welcome to Your Dashboard, {user.name}
                    </h1>
                    <p className="mb-4">Here you can manage your skin scans and view your history.</p>
                    <div className="grid gap-6 mt-6">
                        <div className="border p-4 rounded-lg">
                            <h2 className="text-xl font-semibold mb-2">Upload New Scan</h2>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <Input type="file" accept="image/*" onChange={handleImageChange} />
                                {previewUrl && (
                                    <div className="mt-4">
                                        <Image src={previewUrl} alt="Preview" width={200} height={200} className="rounded-lg" />
                                    </div>
                                )}
                                <Button type="submit" disabled={!selectedImage || isLoading}>
                                    {isLoading ? 'Processing...' : 'Analyze Image'}
                                </Button>
                            </form>
                        </div>
                        {response && (
                            <>
                                <div className="border p-4 rounded-lg">
                                    <h2 className="text-xl font-semibold mb-2">Analysis Result</h2>
                                    <p>{response}</p>
                                </div>

                                <div className="border p-4 rounded-lg">
                                    <h2 className="text-xl font-semibold mb-2">Save to History</h2>
                                    <form onSubmit={handleSaveHistory} className="space-y-4">
                                        <div>
                                            <label htmlFor="historyName" className="block text-sm font-medium text-gray-700">
                                                Name this result
                                            </label>
                                            <Input
                                                id="historyName"
                                                type="text"
                                                value={historyName}
                                                onChange={(e) => setHistoryName(e.target.value)}
                                                placeholder="Enter a name for this scan"
                                                required
                                                className="mt-1"
                                            />
                                        </div>
                                        <Button
                                            type="submit"
                                            disabled={!historyName || isSavingHistory}
                                        >
                                            {isSavingHistory ? 'Saving...' : 'Save to History'}
                                        </Button>
                                    </form>
                                </div>
                            </>
                        )}
                        <History  />
                    </div>
                </div>
            </main>
        </div>
    )
}
