import { NextResponse } from 'next/server'
import pool from '../../../lib/db'
import Groq from 'groq-sdk'

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY })

export async function POST(request: Request) {
  try {
    const { message } = await request.json()

    if (!message) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 })
    }

    // Get latest sensor data
    const sensorResult = await pool.query(`
      SELECT * FROM sensor_readings
      ORDER BY id DESC
      LIMIT 1
    `)

    const cropResult = await pool.query(`
      SELECT * FROM crop_info
      ORDER BY id DESC
      LIMIT 1
    `)

    const sensor = sensorResult.rows[0]
    const crop = cropResult.rows[0]

    // Instant inline recommendation — no async needed
    const moisture = sensor ? parseFloat(sensor.soil_moisture) : null
    const temp = sensor ? parseFloat(sensor.temperature) : null
    const humidity = sensor ? parseFloat(sensor.humidity) : null
    const cropName = crop?.crop_name ?? 'Wheat'
    const cropDay = crop?.crop_day ?? 20

    const recommendation = sensor ? {
      soilCondition: moisture! < 30 ? 'Dry' : moisture! <= 60 ? 'Optimal' : 'Wet',
      irrigationMessage: moisture! < 30
        ? 'Soil is dry. Irrigate immediately.'
        : moisture! <= 60
        ? 'Soil moisture is optimal. No irrigation needed.'
        : 'Soil is too wet. Avoid irrigation.',
      fertilizerType: cropDay <= 15 ? 'NPK' : cropDay <= 35 ? 'Urea' : cropDay <= 55 ? 'Potassium' : 'None',
      fertilizerMessage: `${cropName} is on Day ${cropDay}.`,
    } : null

    // Build system prompt with real sensor context
    const systemPrompt = sensor
      ? `You are an intelligent soil monitoring assistant for a smart agriculture system.
You help farmers make decisions based on real IoT sensor data.

Current sensor readings:
- Soil Moisture: ${moisture}%
- Temperature: ${temp}°C
- Humidity: ${humidity}%

Current crop info:
- Crop: ${cropName}
- Growth Day: ${cropDay}

AI Recommendation Engine says:
- Soil Condition: ${recommendation?.soilCondition}
- Irrigation: ${recommendation?.irrigationMessage}
- Fertilizer: ${recommendation?.fertilizerMessage} (${recommendation?.fertilizerType})

Answer the farmer's question in simple, clear language.
Keep responses short (2-3 sentences max).
If asked something unrelated to farming or soil, politely redirect.`
      : `You are a smart agriculture assistant. No sensor data is available right now. Tell the farmer to check their sensor connection.`

    // Save user message
    await pool.query(
      `INSERT INTO chat_history (role, message) VALUES ($1, $2)`,
      ['user', message]
    )

    // Call Groq
    const completion = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: message },
      ],
      max_tokens: 150,
    })

    const reply = completion.choices[0]?.message?.content ?? 'Sorry, I could not process that.'

    // Save bot reply
    await pool.query(
      `INSERT INTO chat_history (role, message) VALUES ($1, $2)`,
      ['assistant', reply]
    )

    return NextResponse.json({ reply })

  } catch (error) {
    console.error('Chat error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}