import { NextRequest, NextResponse } from 'next/server'
import clientPromise from '../../../../lib/mongodb'
import { verifyToken } from '../../../../lib/auth'
import { ObjectId } from 'mongodb'

export async function GET(req: NextRequest) {
    try {
        const token = req.cookies.get('auth-token')?.value

        if (!token) {
            return NextResponse.json(
                { error: 'Unauthorized' },
                { status: 401 }
            )
        }

        const userData = await verifyToken(token)
        if (!userData) {
            return NextResponse.json(
                { error: 'Invalid token' },
                { status: 401 }
            )
        }

        const client = await clientPromise
        const db = client.db("dermasense")
        const usersCollection = db.collection("users")

        const user = await usersCollection.findOne(
            { _id: new ObjectId(userData._id) },
            { projection: { password: 0 } } // Exclude password from response
        )

        if (!user) {
            return NextResponse.json(
                { error: 'User not found' },
                { status: 404 }
            )
        }

        return NextResponse.json(user)

    } catch (error) {
        console.error('Get user error:', error)
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        )
    }
}