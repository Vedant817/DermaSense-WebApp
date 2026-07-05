import { NextRequest, NextResponse } from 'next/server'

const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024
const ALLOWED_IMAGE_TYPES = new Set([
    'image/jpeg',
    'image/png',
    'image/webp',
])

export async function POST(req: NextRequest) {
    const backendUrl = process.env.BACKEND_URL

    if (!backendUrl) {
        return NextResponse.json(
            { error: 'Image analysis backend is not configured' },
            { status: 503 }
        )
    }

    try {
        const formData = await req.formData()
        const image = formData.get('image')

        if (!(image instanceof File)) {
            return NextResponse.json({ error: 'No image provided' }, { status: 400 })
        }

        if (!ALLOWED_IMAGE_TYPES.has(image.type)) {
            return NextResponse.json(
                { error: 'Unsupported image type. Please upload a JPEG, PNG, or WebP image.' },
                { status: 400 }
            )
        }

        if (image.size > MAX_IMAGE_SIZE_BYTES) {
            return NextResponse.json(
                { error: 'Image is too large. Please upload an image under 5 MB.' },
                { status: 400 }
            )
        }

        const apiFormData = new FormData()
        apiFormData.append('file', image)

        const analysisResponse = await fetch(new URL('/predict', backendUrl), {
            method: 'POST',
            body: apiFormData,
        })

        if (!analysisResponse.ok) {
            return NextResponse.json(
                { error: 'Image analysis backend failed to process the image' },
                { status: 502 }
            )
        }

        const analysisResult = await analysisResponse.json()

        return NextResponse.json({
            result: analysisResult,
        })
    } catch (error) {
        console.error('Error processing image:', error)
        return NextResponse.json({ error: 'Error processing image' }, { status: 500 })
    }
}
