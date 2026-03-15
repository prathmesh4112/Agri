import Image from 'next/image'
import Link from 'next/link'
import { cn } from '@/lib/utils'

interface LogoProps {
  href?: string
  variant?: 'default' | 'dark' | 'light'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  withText?: boolean
}

const sizeMap = {
  sm: { icon: 8, text: 'text-sm' },
  md: { icon: 10, text: 'text-base' },
  lg: { icon: 12, text: 'text-lg' },
}

export function Logo({
  href = '/',
  variant = 'default',
  size = 'md',
  className,
  withText = false,
}: LogoProps) {
  const { icon, text } = sizeMap[size]

  const content = (
    <div className="flex items-center gap-3 group">
      <div className="p-2 bg-gradient-to-br from-primary to-accent rounded-xl shadow-elevation-2 group-hover:shadow-elevation-3 transition-smooth">
        <svg
          width={icon}
          height={icon}
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-primary-foreground"
        >
          <path
            d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z"
            fill="currentColor"
          />
          <path
            d="M15 13c0 .83.67 1.5 1.5 1.5S18 13.83 18 13s-.67-1.5-1.5-1.5-1.5.67-1.5 1.5z"
            fill="currentColor"
          />
        </svg>
      </div>
      {withText && (
        <div className="hidden sm:block">
          <p className={cn('font-bold text-foreground tracking-tight', text)}>
            AgroInsight
          </p>
          <p className="text-xs text-muted-foreground font-medium">Agriculture AI</p>
        </div>
      )}
    </div>
  )

  if (!href) {
    return content
  }

  return <Link href={href}>{content}</Link>
}

export function LogoMark() {
  return (
    <svg
      width={32}
      height={32}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="text-primary"
    >
      <rect width={32} height={32} rx={8} fill="currentColor" fillOpacity="0.1" />
      <path
        d="M16 8L10 14L10 24H16H22V14L16 8Z"
        fill="currentColor"
        fillOpacity="0.3"
      />
      <path
        d="M16 8L22 14V24H16"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M14 18L18 14M18 14L22 10M18 14L18 20"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
