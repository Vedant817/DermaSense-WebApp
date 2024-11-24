import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Cookies from 'js-cookie'

export function useRequireAuth() {
    const router = useRouter()

    useEffect(() => {
        if (typeof window !== 'undefined') {
            // Use `js-cookie` to safely access cookies
            const token = Cookies.get('auth-token')

            // If the token is not found, redirect to login
            if (!token) {   
                router.push('/login')
            }
        }
    }, [router])
}
