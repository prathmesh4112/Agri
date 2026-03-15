import { NextResponse } from 'next/server'
import pool from '../../../lib/db'

export async function POST(request: Request) {
  try {
    const { soil_moisture, temperature, humidity } = await request.json()

    if (
      soil_moisture === undefined ||
      temperature === undefined ||
      humidity === undefined
    ) {
      return NextResponse.json({ error: 'Missing sensor values' }, { status: 400 })
    }

    const sensorResult = await pool.query(
      `INSERT INTO sensor_readings (soil_moisture, temperature, humidity)
       VALUES ($1, $2, $3) RETURNING *`,
      [soil_moisture, temperature, humidity]
    )

    const sensor = sensorResult.rows[0]

    const cropResult = await pool.query(
      `SELECT * FROM crop_info ORDER BY id DESC LIMIT 1`
    )
    const crop = cropResult.rows[0]

    const moisture = parseFloat(sensor.soil_moisture)
    const cropName = crop?.crop_name ?? 'Wheat'
    const cropDay = crop?.crop_day ?? 0

    // Inline recommendation — no import needed
    let irrigationStatus: string
    let irrigationMessage: string

    if (moisture < 30) {
      irrigationStatus = 'needed'
      irrigationMessage = 'Soil is dry. Irrigate immediately.'
    } else if (moisture <= 60) {
      irrigationStatus = 'optimal'
      irrigationMessage = 'Soil moisture is optimal. No irrigation needed.'
    } else {
      irrigationStatus = 'avoid'
      irrigationMessage = 'Soil is too wet. Avoid irrigation.'
    }

    const soilCondition = moisture < 30 ? 'Dry' : moisture <= 60 ? 'Optimal' : 'Wet'

    let fertilizerType: string
    let fertilizerMessage: string

    if (cropDay >= 0 && cropDay <= 15) {
      fertilizerType = 'NPK'
      fertilizerMessage = `${cropName} is in early stage (Day ${cropDay}). Apply NPK fertilizer.`
    } else if (cropDay > 15 && cropDay <= 35) {
      fertilizerType = 'Urea'
      fertilizerMessage = `${cropName} is in vegetative stage (Day ${cropDay}). Apply Urea fertilizer.`
    } else if (cropDay > 35 && cropDay <= 55) {
      fertilizerType = 'Potassium'
      fertilizerMessage = `${cropName} is in flowering stage (Day ${cropDay}). Apply Potassium fertilizer.`
    } else {
      fertilizerType = 'None'
      fertilizerMessage = `${cropName} is in maturity stage (Day ${cropDay}). No fertilizer needed.`
    }

    const recommendation = {
      irrigationStatus,
      irrigationMessage,
      fertilizerType,
      fertilizerMessage,
      soilCondition,
    }

    await pool.query(
      `INSERT INTO recommendations (
        sensor_reading_id,
        irrigation_status,
        irrigation_message,
        fertilizer_type,
        fertilizer_message,
        soil_condition
      ) VALUES ($1, $2, $3, $4, $5, $6)`,
      [
        sensor.id,
        recommendation.irrigationStatus,
        recommendation.irrigationMessage,
        recommendation.fertilizerType,
        recommendation.fertilizerMessage,
        recommendation.soilCondition,
      ]
    )

    console.log(`ESP32 data received — Moisture: ${soil_moisture}%, Temp: ${temperature}°C, Humidity: ${humidity}%`)

    return NextResponse.json({
      success: true,
      reading_id: sensor.id,
      recommendation,
    })

  } catch (error) {
    console.error('Sensor API error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}