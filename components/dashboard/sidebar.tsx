'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  BarChart3,
  Leaf,
  Droplets,
  FileText,
  Home,
  Moon,
  Sun,
  Sprout,
  MessageCircle,
  FlaskConical,
  LogOut,
} from 'lucide-react'
import { useTheme } from 'next-themes'
import { cn } from '@/lib/utils'
import { Settings } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'

const navItems = [
  { name: 'Dashboard', href: '/dashboard', icon: Home },
  { name: 'Crop Assistant', href: '/dashboard/chatbot', icon: MessageCircle },
  { name: 'Crop (Sensor)', href: '/dashboard/crop-recommend/sensor', icon: Sprout },
  { name: 'Crop (Manual)', href: '/dashboard/crop-recommend/manual', icon: FlaskConical },
  { name: 'Soil Data', href: '/dashboard/soil-data', icon: Droplets },
  { name: 'Crop Analysis', href: '/dashboard/crop-analysis', icon: Leaf },
  { name: 'Settings', href: '/dashboard/settings', icon: Settings },
  { name: 'Recommendations', href: '/dashboard/recommendations', icon: FileText },
]

export function Sidebar() {
  const pathname = usePathname()
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <aside className="w-64 border-r border-border bg-gradient-to-b from-sidebar via-sidebar to-sidebar/95 shadow-elevation-1 dark:border-sidebar-border/50 flex flex-col h-full">
      <div className="flex flex-col h-full">
        {/* Logo */}
        <div className="p-6 border-b border-sidebar-border">
          <Link href="/dashboard" className="flex items-center gap-3 group">
            <div className="p-2 bg-sidebar-accent/20 rounded-lg group-hover:bg-sidebar-accent/30 transition-smooth">
              <BarChart3 className="w-6 h-6 text-sidebar-accent" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-sidebar-foreground tracking-tight">
                AgroInsight
              </h1>
              <p className="text-xs text-sidebar-foreground/70 font-medium">
                Agriculture AI Platform
              </p>
            </div>
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-6 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive =
              pathname === item.href ||
              (item.href !== '/dashboard' && pathname.startsWith(item.href))

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-smooth',
                  isActive
                    ? 'bg-sidebar-accent text-sidebar-accent-foreground shadow-elevation-1'
                    : 'text-sidebar-foreground/80 hover:bg-sidebar-primary/20 hover:text-sidebar-foreground'
                )}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                <span>{item.name}</span>
              </Link>
            )
          })}
        </nav>

        {/* Footer */}
        <div className="space-y-3 p-4 border-t border-sidebar-border">
          {mounted && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              className="w-full justify-start gap-2 bg-sidebar-primary/10 hover:bg-sidebar-primary/20 border-sidebar-border text-sidebar-foreground"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-4 h-4" />
                  <span className="text-xs">Light Mode</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4" />
                  <span className="text-xs">Dark Mode</span>
                </>
              )}
            </Button>
          )}

          <Button
  variant="outline"
  size="sm"
  onClick={async () => {
    await fetch('/api/auth/logout', { method: 'POST' })
    window.location.href = '/login'
  }}
  className="w-full justify-start gap-2 bg-sidebar-primary/10 hover:bg-destructive/10 hover:text-destructive border-sidebar-border text-sidebar-foreground"
>
  <LogOut className="w-4 h-4" />
  <span className="text-xs">Logout</span>
</Button>

          <p className="text-xs text-sidebar-foreground/50 text-center pt-2 border-t border-sidebar-border/50">
            Smart Agriculture v1.0
          </p>
        </div>
      </div>
    </aside>
  )
}