import { NextResponse } from 'next/server'
import pool from '../../../lib/db'

export async function GET() {
  try {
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

    if (!sensor) {
      return NextResponse.json({ error: 'No sensor data found' }, { status: 404 })
    }

    const moisture = parseFloat(sensor.soil_moisture)
    const cropName = crop?.crop_name ?? 'Wheat'
    const cropDay = crop?.crop_day ?? 20

    // Inline recommendation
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

    // Get last 5 recommendations from history
    const historyResult = await pool.query(`
      SELECT r.*, s.soil_moisture, s.temperature, s.humidity
      FROM recommendations r
      JOIN sensor_readings s ON r.sensor_reading_id = s.id
      ORDER BY r.created_at DESC
      LIMIT 5
    `)

    return NextResponse.json({
      current: {
        sensor: {
          soil_moisture: moisture,
          temperature: parseFloat(sensor.temperature),
          humidity: parseFloat(sensor.humidity),
        },
        crop: {
          name: cropName,
          day: cropDay,
        },
        recommendation,
      },
      history: historyResult.rows.map((row) => ({
        id: row.id,
        soil_moisture: parseFloat(row.soil_moisture),
        temperature: parseFloat(row.temperature),
        humidity: parseFloat(row.humidity),
        irrigation_status: row.irrigation_status,
        irrigation_message: row.irrigation_message,
        fertilizer_type: row.fertilizer_type,
        fertilizer_message: row.fertilizer_message,
        soil_condition: row.soil_condition,
        created_at: row.created_at,
      })),
    })

  } catch (error) {
    console.error('Database error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}