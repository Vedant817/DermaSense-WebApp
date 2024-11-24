import { useState, useEffect } from 'react'

interface User {
    name: string;
    email: string;
}

export function useUser() {
    const [user, setUser] = useState<User | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        async function fetchUser() {
            try {
                const res = await fetch('/api/auth/me', {
                    credentials: 'include'
                })
            if (res.ok) {
                    const userData = await res.json()
                    setUser(userData)
                }
            } catch (error) {
                console.error('Error fetching user:', error)
            } finally {
                setLoading(false)
            }
        }

        fetchUser()
    }, [])

    return { user, loading }
}