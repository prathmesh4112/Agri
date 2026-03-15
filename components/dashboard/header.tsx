'use client'

import { useEffect, useState } from 'react'
import { Bell, Search, Settings, HelpCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import Link from 'next/link'

interface User {
  id: number
  name: string
  email: string
  role: string
}

export function DashboardHeader() {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    fetch('/api/auth/me')
      .then((res) => res.json())
      .then((data) => {
        if (data.user) setUser(data.user)
      })
      .catch(() => {})
  }, [])

  // Get initials from name
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  return (
    <header className="border-b border-border bg-card/50 backdrop-blur supports-[backdrop-filter]:bg-card/30 sticky top-0 z-50">
      <div className="flex items-center justify-between px-8 py-4">
        {/* Left: Search */}
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search fields, crops, data..."
              className="pl-10 h-10 bg-muted/50 border-border focus:bg-background transition-smooth"
            />
          </div>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-4 ml-8">
          {/* Notifications */}
          <Button
            variant="ghost"
            size="icon"
            className="relative hover:bg-muted transition-smooth"
          >
            <Bell className="w-5 h-5 text-foreground/70" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full" />
          </Button>

          {/* Help */}
          <Button
            variant="ghost"
            size="icon"
            className="hover:bg-muted transition-smooth"
          >
            <HelpCircle className="w-5 h-5 text-foreground/70" />
          </Button>

          {/* Settings */}
          <Link href="/dashboard/settings">
  <Button
    variant="ghost"
    size="icon"
    className="hover:bg-muted transition-smooth"
  >
    <Settings className="w-5 h-5 text-foreground/70" />
  </Button>
</Link>

          {/* Divider */}
          <div className="w-px h-8 bg-border" />

          {/* User Profile */}
          <div className="flex items-center gap-3 pl-2">
            <div className="text-right">
              <p className="text-sm font-semibold text-foreground">
                {user ? user.name : '...'}
              </p>
              <p className="text-xs text-muted-foreground">
                {user ? user.role : '...'}
              </p>
            </div>
            <Avatar className="h-10 w-10 border-2 border-primary/20">
              <AvatarImage
                src={
                  user
                    ? `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`
                    : ''
                }
                alt={user?.name ?? 'User'}
              />
              <AvatarFallback>
                {user ? getInitials(user.name) : '?'}
              </AvatarFallback>
            </Avatar>
          </div>
        </div>
      </div>
    </header>
  )
}