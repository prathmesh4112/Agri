import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'
import { verifyToken, signToken } from '../../../../lib/auth'
import pool from '../../../../lib/db'

export async function PUT(request: Request) {
  try {
    const cookieStore = await cookies()
    const token = cookieStore.get('token')?.value
    if (!token) return NextResponse.json({ error: 'Not authenticated' }, { status: 401 })

    const user = verifyToken(token)
    if (!user) return NextResponse.json({ error: 'Invalid token' }, { status: 401 })

    const { name, email, role } = await request.json()

    const result = await pool.query(
      `UPDATE users SET name=$1, email=$2, role=$3 WHERE id=$4 RETURNING id, name, email, role`,
      [name, email, role, user.id]
    )

    const updated = result.rows[0]

    // Issue new token with updated info
    const newToken = signToken(updated)
    const response = NextResponse.json({ user: updated })
    response.cookies.set('token', newToken, {
      httpOnly: true,
      maxAge: 60 * 60 * 24 * 7,
      path: '/',
    })

    return response

  } catch (error) {
    console.error('Update error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}