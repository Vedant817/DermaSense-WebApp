import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'

interface User {
    id: string;
    name: string;
    email: string;
}

export function useAuth() {
    const [user, setUser] = useState<User | null>(null)
    const [loading, setLoading] = useState(true)
    const router = useRouter()

    useEffect(() => {
        async function loadUserFromSession() {
            try {
                const response = await fetch('/api/auth/me')
                if (response.ok) {
                    const userData = await response.json()
                    setUser(userData)
                } else {
                    setUser(null)
                    router.push('/login')
                }
            } catch (error) {
                console.error('Error loading user:', error)
                setUser(null)
            } finally {
                setLoading(false)
            }
        }

        loadUserFromSession()
    }, [router])

    return { user, loading }
}