import { NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import crypto from 'crypto'
import pool from '../../../../lib/db'
import { signToken } from '../../../../lib/auth'
import { sendVerificationEmail } from '../../../../lib/mailer'

export async function POST(request: Request) {
  try {
    const { name, email, password, role } = await request.json()

    if (!name || !email || !password) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 })
    }

    // Check if email already exists
    const existing = await pool.query(
      `SELECT id FROM users WHERE email = $1`,
      [email]
    )

    if (existing.rows.length > 0) {
      return NextResponse.json({ error: 'Email already registered' }, { status: 400 })
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10)

    // Insert user — not verified yet
    const result = await pool.query(
      `INSERT INTO users (name, email, password, role, is_verified)
       VALUES ($1, $2, $3, $4, false)
       RETURNING id, name, email, role`,
      [name, email, hashedPassword, role ?? 'Farmer']
    )

    const user = result.rows[0]

    // Generate verification token
    const token = crypto.randomBytes(32).toString('hex')
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000) // 24 hours

    await pool.query(
      `INSERT INTO verification_tokens (user_id, token, expires_at)
       VALUES ($1, $2, $3)`,
      [user.id, token, expiresAt]
    )

    // Send verification email
    await sendVerificationEmail(email, name, token)

    return NextResponse.json({
      message: 'Account created! Please check your email to verify your account.',
    }, { status: 201 })

  } catch (error) {
    console.error('Signup error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}