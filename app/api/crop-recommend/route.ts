import { NextResponse } from 'next/server'
import pool from '../../../lib/db'
import Groq from 'groq-sdk'

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY })

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { mode, ph, nitrogen, phosphorus, potassium } = body

    // Get latest sensor data
    const sensorResult = await pool.query(`
      SELECT * FROM sensor_readings
      ORDER BY created_at DESC
      LIMIT 1
    `)

    const sensor = sensorResult.rows[0]

    if (!sensor) {
      return NextResponse.json({ error: 'No sensor data found' }, { status: 404 })
    }

    const moisture = parseFloat(sensor.soil_moisture)
    const temperature = parseFloat(sensor.temperature)
    const humidity = parseFloat(sensor.humidity)

    let prompt = ''

    if (mode === 'sensor') {
      prompt = `You are an expert agricultural scientist.
Based on the following soil sensor readings, recommend the TOP 3 most suitable crops to grow.

Sensor Data:
- Soil Moisture: ${moisture}%
- Temperature: ${temperature}°C
- Humidity: ${humidity}%

For each crop provide:
1. Crop name
2. Why it suits these conditions (1 sentence)
3. Expected yield potential (Low/Medium/High)

Format your response as JSON array like this:
[
  {
    "crop": "Wheat",
    "reason": "Wheat thrives in moderate moisture and temperature conditions.",
    "yield": "High"
  }
]
Only return the JSON array, nothing else.`

    } else {
      prompt = `You are an expert agricultural scientist.
Based on the following complete soil analysis, recommend the TOP 3 most suitable crops to grow.

Sensor Data (from IoT sensors):
- Soil Moisture: ${moisture}%
- Temperature: ${temperature}°C
- Humidity: ${humidity}%

Manual Soil Test Data (entered by farmer):
- pH Level: ${ph}
- Nitrogen (N): ${nitrogen} mg/kg
- Phosphorus (P): ${phosphorus} mg/kg
- Potassium (K): ${potassium} mg/kg

For each crop provide:
1. Crop name
2. Why it suits these conditions (1 sentence)
3. Expected yield potential (Low/Medium/High)

Format your response as JSON array like this:
[
  {
    "crop": "Wheat",
    "reason": "Wheat thrives in neutral pH with adequate NPK levels.",
    "yield": "High"
  }
]
Only return the JSON array, nothing else.`
    }

    const completion = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: [
        { role: 'user', content: prompt }
      ],
      max_tokens: 500,
    })

    const raw = completion.choices[0]?.message?.content ?? '[]'

    // Safely parse JSON
    let recommendations = []
    try {
      const jsonMatch = raw.match(/\[[\s\S]*\]/)
      recommendations = jsonMatch ? JSON.parse(jsonMatch[0]) : []
    } catch {
      recommendations = []
    }

    return NextResponse.json({
      recommendations,
      sensorData: { moisture, temperature, humidity },
      manualData: mode === 'manual' ? { ph, nitrogen, phosphorus, potassium } : null,
    })

  } catch (error) {
    console.error('Crop recommend error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}