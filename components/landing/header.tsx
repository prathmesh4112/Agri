import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Leaf, ArrowRight } from 'lucide-react'

export function LandingHeader() {
  return (
    <header className="border-b border-border bg-card/50 backdrop-blur supports-[backdrop-filter]:bg-background/50 sticky top-0 z-50 shadow-elevation-1">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center shadow-elevation-2 group-hover:shadow-elevation-3 transition-smooth">
            <Leaf className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <p className="font-bold text-lg text-foreground tracking-tight">AgroInsight</p>
            <p className="text-xs text-muted-foreground font-medium">Enterprise Agriculture AI</p>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-12">
          <Link
            href="#features"
            className="text-sm font-semibold text-foreground/70 hover:text-foreground transition-smooth relative group"
          >
            Features
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
          </Link>
          <Link
            href="/signup"
            className="text-sm font-semibold text-foreground/70 hover:text-foreground transition-smooth relative group"
          >
            Platform
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
          </Link>
          <Link
            href="#"
            className="text-sm font-semibold text-foreground/70 hover:text-foreground transition-smooth relative group"
          >
            Pricing
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300" />
          </Link>
        </nav>

        <div className="flex items-center gap-3">
         <Button variant="ghost" size="sm" className="hidden sm:flex gap-2 font-semibold" asChild>
  <Link href="/login">
    Sign In
  </Link>
</Button>
          <Link href="/signup">
            <Button size="sm" className="gap-2 shadow-elevation-2">
              Get Started
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </header>
  )
}
