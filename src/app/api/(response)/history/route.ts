import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import clientPromise from '../../../../lib/mongodb'
import { ObjectId } from 'mongodb'

const historySchema = z.object({
    userId: z.string(),
    name: z.string().min(2),
    response: z.string(),
    imageUrl: z.string().url(),
})

export async function POST(req: NextRequest) {
    try {
        const body = await req.json()
        const { userId, name, response, imageUrl } = historySchema.parse(body)

        const client = await clientPromise
        const db = client.db("dermasense")
        const historyCollection = db.collection("history")

        // Create history entry
        const result = await historyCollection.insertOne({
            userId: new ObjectId(userId),
            name,
            response,
            imageUrl,
            createdAt: new Date(),
        })

        return NextResponse.json(
            { message: 'History entry saved successfully', id: result.insertedId },
            { status: 201 }
        )

    } catch (error) {
        if (error instanceof z.ZodError) {
            return NextResponse.json(
                { error: error.errors[0].message },
                { status: 400 }
            )
        }
        console.error('History save error:', error)
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        )
    }
}

export async function GET(req: NextRequest) {
    try {
        const client = await clientPromise
        const db = client.db("dermasense")
        const historyCollection = db.collection("history")

        const userId = req.nextUrl.searchParams.get('userId')
        if (!userId) {
            return NextResponse.json(
                { error: 'User ID is required' },
                { status: 400 }
            )
        }

        const history = await historyCollection
            .find({ userId: new ObjectId(userId) })
            .sort({ createdAt: -1 })
            .toArray()

        return NextResponse.json(history)

    } catch (error) {
        console.error('History fetch error:', error)
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        )
    }
}