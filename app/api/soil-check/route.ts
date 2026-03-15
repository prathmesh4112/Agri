import { NextResponse } from 'next/server'
import pool from '../../../lib/db'
import Groq from 'groq-sdk'

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY })

export async function POST() {
  try {
    // Get latest sensor reading automatically
    const sensorResult = await pool.query(
      `SELECT * FROM sensor_readings ORDER BY id DESC LIMIT 1`
    )
    const sensor = sensorResult.rows[0]

    if (!sensor) {
      return NextResponse.json({ error: 'No sensor data found' }, { status: 404 })
    }

    const moisture = parseFloat(sensor.soil_moisture)
    const temperature = parseFloat(sensor.temperature)
    const humidity = parseFloat(sensor.humidity)

    const prompt = `You are an expert agricultural scientist.

A farmer wants to check their soil before planting using IoT sensor data.

Current sensor readings:
- Soil Moisture: ${moisture}%
- Temperature: ${temperature}°C
- Humidity: ${humidity}%

Based on these readings analyze the soil and respond ONLY with this JSON:
{
  "health_score": 75,
  "overall_health": "Good",
  "issues": ["Low moisture", "High temperature"],
  "crop_recommendations": [
    { "crop": "Wheat", "suitability": "Excellent", "reason": "Thrives in these conditions", "yield": "High" },
    { "crop": "Rice", "suitability": "Good", "reason": "Suitable moisture levels", "yield": "Medium" },
    { "crop": "Maize", "suitability": "Moderate", "reason": "Needs more moisture", "yield": "Medium" }
  ],
  "soil_improvements": ["Increase irrigation", "Add mulch to retain moisture"],
  "fertilizer_before_planting": "Apply NPK fertilizer 2 weeks before planting"
}
Only return JSON, nothing else.`

    const completion = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 800,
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
      return NextResponse.json({ error: 'Could not analyze soil' }, { status: 500 })
    }

    return NextResponse.json({
      result,
      sensor: { moisture, temperature, humidity }
    })

  } catch (error) {
    console.error('Soil check error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}