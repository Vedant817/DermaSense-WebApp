import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

interface User {
    _id: string;
    name: string;
    email: string;
}

export function useUser() {
    const [user, setUser] = useState<User | null>(null)
    const [loading, setLoading] = useState(true)
    const router = useRouter()

    useEffect(() => {
        async function fetchUser() {
            try {
                const res = await fetch('/api/auth/me', {
                    credentials: 'include'
                })
                if (res.ok) {
                    const userData = await res.json()
                    setUser(userData)
                } else {
                    // If unauthorized, redirect to login
                    if (res.status === 401) {
                        router.push('/login')
                    }
                }
            } catch (error) {
                console.error('Error fetching user:', error)
                router.push('/login')
            } finally {
                setLoading(false)
            }
        }

        fetchUser()
    }, [router])

    return { user, loading }
}