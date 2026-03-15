import { NextResponse } from 'next/server'
import crypto from 'crypto'
import pool from '../../../../lib/db'
import { sendVerificationEmail } from '../../../../lib/mailer'

export async function POST(request: Request) {
  try {
    const { email } = await request.json()

    if (!email) {
      return NextResponse.json({ error: 'Email is required' }, { status: 400 })
    }

    // Find user
    const result = await pool.query(
      `SELECT * FROM users WHERE email = $1`,
      [email]
    )

    if (result.rows.length === 0) {
      return NextResponse.json({ error: 'Email not found' }, { status: 404 })
    }

    const user = result.rows[0]

    if (user.is_verified) {
      return NextResponse.json({ error: 'Email is already verified' }, { status: 400 })
    }

    // Delete old tokens
    await pool.query(
      `DELETE FROM verification_tokens WHERE user_id = $1`,
      [user.id]
    )

    // Generate new token
    const token = crypto.randomBytes(32).toString('hex')
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000)

    await pool.query(
      `INSERT INTO verification_tokens (user_id, token, expires_at)
       VALUES ($1, $2, $3)`,
      [user.id, token, expiresAt]
    )

    // Send email
    await sendVerificationEmail(email, user.name, token)

    return NextResponse.json({ message: 'Verification email sent!' })

  } catch (error) {
    console.error('Resend error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}