import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { verifyToken } from './lib/auth'

export async function middleware(request: NextRequest) {
    const protectedPaths = ['/dashboard', '/chatbot']

    if (protectedPaths.some(path => request.nextUrl.pathname.startsWith(path))) {
        const token = request.cookies.get('auth-token')?.value

        if (!token) {
            return NextResponse.redirect(new URL('/login', request.url))
        }

        const userData = await verifyToken(token)
        if (!userData) {
            return NextResponse.redirect(new URL('/login', request.url))
        }
    }

    return NextResponse.next()
}

export const config = {
    matcher: ['/dashboard/:path*', '/chatbot/:path*']
}