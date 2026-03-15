import React from "react"
import type { Metadata, Viewport } from 'next'

import './globals.css'
import { ThemeProvider } from '@/components/providers/theme-provider'

export const metadata: Metadata = {
  title: {
    default: 'AgroInsight - Smart Agriculture Management',
    template: '%s | AgroInsight',
  },
  description: 'Enterprise-grade AI-powered soil analysis and crop nutrient management for precision agriculture. Real-time IoT monitoring with AI-driven insights.',
  keywords: ['agriculture', 'soil analysis', 'crop management', 'AI', 'precision farming', 'nutrient management'],
  authors: [{ name: 'AgroInsight Technologies' }],
  creator: 'AgroInsight',
  publisher: 'AgroInsight',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://agroinsight.io',
    siteName: 'AgroInsight',
    title: 'AgroInsight - Smart Agriculture Management',
    description: 'Enterprise-grade AI-powered soil analysis and crop nutrient management',
    images: [
      {
        url: 'https://agroinsight.io/og-image.png',
        width: 1200,
        height: 630,
        alt: 'AgroInsight Platform',
      },
    ],
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  minimumScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#050505' },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body className="font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
