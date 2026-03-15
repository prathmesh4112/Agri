import { NextResponse } from 'next/server'
import pool from '../../../lib/db'

export async function GET() {
  try {
    const result = await pool.query(`
      SELECT 
        id,
        soil_moisture,
        temperature,
        humidity,
        created_at
      FROM sensor_readings
      ORDER BY id DESC
    `)

    const readings = result.rows.map((row) => ({
      id: row.id,
      soil_moisture: parseFloat(row.soil_moisture),
      temperature: parseFloat(row.temperature),
      humidity: parseFloat(row.humidity),
      created_at: row.created_at,
    }))

    return NextResponse.json({ readings })

  } catch (error) {
    console.error('Database error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}