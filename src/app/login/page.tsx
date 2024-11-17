'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Shield } from 'lucide-react'

export default function LoginPage() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const router = useRouter()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        try {
            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
                credentials: 'include'
            });

            if (response.ok) {
                const data = await response.json();
                localStorage.setItem('auth-token', data.token);
                router.replace('/dashboard');
            } else {
                const data = await response.json();
                setError(data.error || 'Login failed');
            }
        } catch (error) {
            console.log(error);
            setError('An error occurred during login');
        }
    };

    return (
        <div className="flex flex-col min-h-screen">
            <header className="px-4 lg:px-6 h-14 flex items-center">
                <Link className="flex items-center justify-center" href="/">
                    <Shield className="h-6 w-6" />
                    <span className="ml-2 text-lg font-bold">DermaSense</span>
                </Link>
            </header>
            <main className="flex-1 flex items-center justify-center">
                <div className="w-full max-w-md space-y-8 px-4 py-8 bg-white shadow-lg rounded-lg">
                    <div className="space-y-2 text-center">
                        <h1 className="text-3xl font-bold">Login to DermaSense</h1>
                        <p className="text-gray-500">Enter your credentials to access your account</p>
                    </div>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <Label htmlFor="email">Email</Label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="you@example.com"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="password">Password</Label>
                            <Input
                                id="password"
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                        {error && (
                            <Alert variant="destructive">
                                <AlertDescription>{error}</AlertDescription>
                            </Alert>
                        )}
                        <Button type="submit" className="w-full">Login</Button>
                    </form>
                    <p className="text-center text-sm">
                        Don&apos;t have an account?{' '}
                        <Link href="/register" className="font-medium text-primary hover:underline">
                            Register here
                        </Link>
                    </p>
                </div>
            </main>
        </div>
    )
}