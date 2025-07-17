import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
    const formData = await req.formData();
    const image = formData.get('image') as File;

    if (!image) {
        return NextResponse.json({ error: 'No image provided' }, { status: 400 });
    }

    try {
        const apiFormData = new FormData();
        apiFormData.append('file', image);

        const analysisResponse = await fetch(`${process.env.BACKEND_URL}/predict` || '', {
            method: 'POST',
            body: apiFormData,
        });
        const analysisResult = await analysisResponse.json();

        return NextResponse.json({
            result: analysisResult,
        });
    } catch (error) {
        console.error('Error processing image:', error);
        return NextResponse.json({ error: 'Error processing image' }, { status: 500 });
    }
}