import { NextResponse } from 'next/server'
import pool from '../../../lib/db'

export async function GET() {
  try {
    const result = await pool.query(
      `SELECT * FROM crop_info ORDER BY id DESC LIMIT 1`
    )
    return NextResponse.json({ crop: result.rows[0] })
  } catch (error) {
    console.error('Crop info error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  try {
    const { crop_name, crop_day } = await request.json()

    if (!crop_name || crop_day === undefined) {
      return NextResponse.json({ error: 'crop_name and crop_day are required' }, { status: 400 })
    }

    const result = await pool.query(
      `UPDATE crop_info SET crop_name=$1, crop_day=$2, updated_at=NOW()
       WHERE id = (SELECT id FROM crop_info ORDER BY id DESC LIMIT 1)
       RETURNING *`,
      [crop_name, crop_day]
    )

    return NextResponse.json({ crop: result.rows[0] })
  } catch (error) {
    console.error('Crop update error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}