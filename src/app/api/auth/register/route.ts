import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { z } from 'zod'
import clientPromise from '../../../../lib/mongodb'
import { generateToken } from '../../../../lib/auth'

const registerSchema = z.object({
    name: z.string().min(2),
    email: z.string().email(),
    password: z.string().min(6),
})

export async function POST(req: NextRequest) {
    try {
        const body = await req.json()
        const { name, email, password } = registerSchema.parse(body)

        const client = await clientPromise
        const db = client.db("dermasense")
        const usersCollection = db.collection("users")

        // Check if user already exists
        const existingUser = await usersCollection.findOne({ email })

        if (existingUser) {
            return NextResponse.json(
                { error: 'User already exists' },
                { status: 400 }
            )
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10)

        // Create user
        const result = await usersCollection.insertOne({
            name,
            email,
            password: hashedPassword,
            createdAt: new Date(),
            updatedAt: new Date()
        })

        const user = {
            _id: result.insertedId.toString(),
            email,
            name
        }

        // Generate token
        const token = await generateToken(user)

        // Set cookie
        const response = NextResponse.json(
            { message: 'Registration successful' },
            { status: 201 }
        )

        response.cookies.set('auth-token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 86400 // 24 hours
        })

        return response

    } catch (error) {
        if (error instanceof z.ZodError) {
            return NextResponse.json(
                { error: error.errors[0].message },
                { status: 400 }
            )
        }
        console.error('Registration error:', error)
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        )
    }
}