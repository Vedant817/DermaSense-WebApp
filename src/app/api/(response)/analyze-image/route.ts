import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
    const formData = await req.formData();
    const image = formData.get('image') as File;

    if (!image) {
        return NextResponse.json({ error: 'No image provided' }, { status: 400 });
    }

    try {
        // Create a new FormData to send the image
        const apiFormData = new FormData();
        apiFormData.append('file', image);

        // Send the image directly to your API
        const analysisResponse = await fetch(process.env.NGROK_LINK || '', {
            method: 'POST',
            body: apiFormData, // Send the FormData containing the image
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