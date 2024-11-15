import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export function useRequireAuth() {
    const router = useRouter()

    useEffect(() => {
        if (typeof window !== 'undefined') {
            const token = document.cookie.includes('auth-token')
            if (!token) {
                router.push('/login')
            }
        }
    }, [router])
}