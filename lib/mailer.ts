import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
})

export async function sendVerificationEmail(
  to: string,
  name: string,
  token: string
) {
  const verifyUrl = `${process.env.NEXT_PUBLIC_APP_URL}/verify-email?token=${token}`

  await transporter.sendMail({
    from: `"AgroInsight" <${process.env.GMAIL_USER}>`,
    to,
    subject: 'Verify your AgroInsight account',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: #16a34a; padding: 24px; text-align: center; border-radius: 8px 8px 0 0;">
          <h1 style="color: white; margin: 0; font-size: 24px;">AgroInsight</h1>
          <p style="color: #dcfce7; margin: 4px 0 0;">Smart Agriculture Platform</p>
        </div>
        <div style="background: #ffffff; padding: 32px; border: 1px solid #e5e7eb; border-top: none; border-radius: 0 0 8px 8px;">
          <h2 style="color: #111827; margin-top: 0;">Hello, ${name}!</h2>
          <p style="color: #6b7280;">Thank you for signing up. Please verify your email address to activate your account.</p>
          <a href="${verifyUrl}"
            style="display: inline-block; background: #16a34a; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: bold; margin: 16px 0;">
            Verify Email Address
          </a>
          <p style="color: #9ca3af; font-size: 14px; margin-top: 24px;">
            This link expires in 24 hours. If you didn't create an account, ignore this email.
          </p>
          <p style="color: #9ca3af; font-size: 12px;">
            Or copy this link: <a href="${verifyUrl}" style="color: #16a34a;">${verifyUrl}</a>
          </p>
        </div>
      </div>
    `,
  })
}