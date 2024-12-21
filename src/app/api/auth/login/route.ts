import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { z } from 'zod'
import clientPromise from '../../../../lib/mongodb'
import { generateToken } from '../../../../lib/auth'

const loginSchema = z.object({
    email: z.string().email(),
    password: z.string(),
})

export async function POST(req: NextRequest) {
    try {
        const body = await req.json()
        const { email, password } = loginSchema.parse(body)

        const client = await clientPromise
        const db = client.db("dermasense")
        const usersCollection = db.collection("users")

        const user = await usersCollection.findOne({ email })

        if (!user) {
            return NextResponse.json(
                { error: 'Invalid credentials' },
                { status: 401 }
            )
        }

        const isValidPassword = await bcrypt.compare(password, user.password)
        if (!isValidPassword) {
            return NextResponse.json(
                { error: 'Invalid credentials' },
                { status: 401 }
            )
        }

        const token = await generateToken({
            _id: user._id.toString(),
            email: user.email,
            name: user.name,
        })

        const response = NextResponse.json(
            {
                message: 'Login successful',
                user: {
                    email: user.email,
                    name: user.name
                },
                token: token,
                status: 200
            }
        )

        response.cookies.set('auth-token', token, {
            httpOnly: true,
            // secure: process.env.NODE_ENV === 'production',
            secure: false,
            // sameSite: 'lax',
            maxAge: 86400, //? 24 hours
            path: '/',
        });

        return response

    } catch (error) {
        if (error instanceof z.ZodError) {
            return NextResponse.json(
                { error: error.errors[0].message },
                { status: 400 }
            )
        }
        console.error('Login error:', error)
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        )
    }
}