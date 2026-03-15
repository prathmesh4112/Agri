import { NextResponse } from 'next/server'
import Groq from 'groq-sdk'

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY })

export async function POST(request: Request) {
  try {
    const formData = await request.formData()
    const image = formData.get('image') as File

    if (!image) {
      return NextResponse.json({ error: 'No image provided' }, { status: 400 })
    }

    // Convert image to base64
    const bytes = await image.arrayBuffer()
    const base64 = Buffer.from(bytes).toString('base64')
    const mimeType = image.type

    const completion = await groq.chat.completions.create({
      model: 'meta-llama/llama-4-scout-17b-16e-instruct',
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'image_url',
              image_url: {
                url: `data:${mimeType};base64,${base64}`,
              },
            },
            {
              type: 'text',
              text: `You are an expert agricultural scientist specializing in crop disease and nutrient deficiency detection.

Analyze this crop image and provide a detailed assessment.

Respond ONLY with a JSON object in this exact format:
{
  "deficiency": "Name of detected deficiency or disease (e.g. Nitrogen Deficiency, Leaf Blight, Healthy)",
  "confidence": 85,
  "severity": "Mild | Moderate | Severe | None",
  "symptoms": "Brief description of visible symptoms you detected",
  "recommendation": "Specific actionable treatment recommendation",
  "fertilizer": "Specific fertilizer name if applicable, or None",
  "urgency": "Immediate | Within 3-5 days | Within 2 weeks | No action needed"
}

Only return the JSON, no other text.`,
            },
          ],
        },
      ],
      max_tokens: 500,
    })

    const raw = completion.choices[0]?.message?.content ?? '{}'

    let result
    try {
      const jsonMatch = raw.match(/\{[\s\S]*\}/)
      result = jsonMatch ? JSON.parse(jsonMatch[0]) : null
    } catch {
      result = null
    }

    if (!result) {
      return NextResponse.json({ error: 'Could not analyze image' }, { status: 500 })
    }

    return NextResponse.json({ result })

  } catch (error) {
    console.error('Crop analysis error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}