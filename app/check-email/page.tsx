'use client'

import { useSearchParams } from 'next/navigation'
import { Sprout, Mail } from 'lucide-react'
import Link from 'next/link'

export default function CheckEmailPage() {
  const searchParams = useSearchParams()
  const email = searchParams.get('email')

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="w-full max-w-md text-center space-y-6">
        <div className="flex justify-center">
          <div className="p-3 bg-primary/10 rounded-2xl">
            <Sprout className="w-10 h-10 text-primary" />
          </div>
        </div>

        <div className="bg-card border border-border rounded-2xl p-8 space-y-4">
          <Mail className="w-12 h-12 text-primary mx-auto" />
          <h2 className="text-2xl font-bold text-foreground">Check your email</h2>
          <p className="text-muted-foreground">
            We sent a verification link to
          </p>
          <p className="font-semibold text-foreground">{email}</p>
          <p className="text-sm text-muted-foreground">
            Click the link in the email to verify your account. The link expires in 24 hours.
          </p>
          <div className="pt-2 border-t border-border">
            <p className="text-sm text-muted-foreground">
              Already verified?{' '}
              <Link href="/login" className="text-primary hover:underline font-medium">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}