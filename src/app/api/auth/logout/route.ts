import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
    console.log(request);
    const response = NextResponse.json(
        { message: 'Logout successful' },
        { status: 200 }
    )

    response.cookies.delete('auth-token')
    localStorage.removeItem('auth-token')

    return response
}