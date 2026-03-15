import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import bcrypt from 'bcryptjs'
import { verifyToken } from '../../../../lib/auth'
import pool from '../../../../lib/db'

export async function PUT(request: Request) {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get('token')?.value
    if (!token) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })

    const user = verifyToken(token)
    if (!user) return NextResponse.json({ error: 'Invalid token' }, { status: 401 })

    const { currentPassword, newPassword } = await request.json()

    // Get current hashed password
    const result = await pool.query(`SELECT password FROM users WHERE id=$1`, [user.id])
    const dbUser = result.rows[0]

    // Verify current password
    const valid = await bcrypt.compare(currentPassword, dbUser.password)
    if (!valid) return NextResponse.json({ error: 'Current password is incorrect' }, { status: 400 })

    // Hash and save new password
    const hashed = await bcrypt.hash(newPassword, 10)
    await pool.query(`UPDATE users SET password=$1 WHERE id=$2`, [hashed, user.id])

    return NextResponse.json({ success: true })

  } catch (error) {
    console.error('Password update error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}