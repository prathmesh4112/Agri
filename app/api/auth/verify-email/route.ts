import { NextResponse } from 'next/server'
import pool from '../../../../lib/db'
import { signToken } from '../../../../lib/auth'

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const token = searchParams.get('token')

    if (!token) {
      return NextResponse.json({ error: 'Token is required' }, { status: 400 })
    }

    // Find token
    const tokenResult = await pool.query(
      `SELECT * FROM verification_tokens
       WHERE token = $1 AND expires_at > NOW()`,
      [token]
    )

    if (tokenResult.rows.length === 0) {
      return NextResponse.json({ error: 'Invalid or expired token' }, { status: 400 })
    }

    const userId = tokenResult.rows[0].user_id

    // Mark user as verified
    const userResult = await pool.query(
      `UPDATE users SET is_verified = true
       WHERE id = $1
       RETURNING id, name, email, role`,
      [userId]
    )

    const user = userResult.rows[0]

    // Delete used token
    await pool.query(
      `DELETE FROM verification_tokens WHERE user_id = $1`,
      [userId]
    )

    // Sign JWT and set cookie
    const jwtToken = signToken(user)
    const response = NextResponse.redirect(
      new URL('/dashboard', request.url)
    )

    response.cookies.set('token', jwtToken, {
      httpOnly: true,
      maxAge: 60 * 60 * 24 * 7,
      path: '/',
    })

    return response

  } catch (error) {
    console.error('Verify error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}