import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { LandingHeader } from '@/components/landing/header'
import { LandingFooter } from '@/components/landing/footer'
import { Droplets, Leaf, Camera, ArrowRight } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <LandingHeader />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="px-6 py-32 md:py-48 max-w-7xl mx-auto w-full">
          <div className="text-center space-y-8 animate-fade-in">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
                <span className="w-2 h-2 bg-primary rounded-full" />
                <span className="text-sm font-semibold text-primary">Enterprise AI Solution</span>
              </div>
              <h1 className="text-6xl md:text-7xl font-bold text-foreground leading-tight text-balance">
                Smart Agriculture
                <span className="bg-gradient-to-r from-primary via-primary to-tertiary bg-clip-text text-transparent block">
                  Powered by AI
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed font-medium">
                Enterprise-grade soil analysis and crop nutrient management. Real-time IoT monitoring with machine learning insights for maximum yield optimization.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
              <Link href="/dashboard" className="group">
                <Button size="lg" className="gap-2 shadow-elevation-2 hover:shadow-elevation-3 transition-smooth">
                  <span>View Dashboard</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/dashboard/crop-analysis" className="group">
                <Button size="lg" variant="outline" className="gap-2 border-2 hover:bg-muted transition-smooth bg-transparent">
                  <Camera className="w-4 h-4" />
                  <span>Analyze Crop</span>
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="px-6 py-24 md:py-32 bg-muted/30 border-t border-border">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20 animate-fade-in">
              <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance">
                Enterprise Features
              </h2>
              <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto font-medium">
                Comprehensive agricultural intelligence for maximum precision and profitability
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Feature 1 */}
              <Card className="p-8 border border-border hover:border-primary/50 hover:shadow-elevation-3 transition-smooth bg-card/50 group">
                <div className="mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/10 rounded-xl flex items-center justify-center group-hover:from-primary/30 group-hover:to-primary/20 transition-smooth">
                    <Droplets className="w-8 h-8 text-primary" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3">
                  Real-Time Monitoring
                </h3>
                <p className="text-muted-foreground leading-relaxed font-medium">
                  IoT sensors continuously monitor soil moisture, pH, and nutrient levels with 99.9% uptime SLA.
                </p>
              </Card>

              {/* Feature 2 */}
              <Card className="p-8 border border-border hover:border-secondary/50 hover:shadow-elevation-3 transition-smooth bg-card/50 group">
                <div className="mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-secondary/20 to-secondary/10 rounded-xl flex items-center justify-center group-hover:from-secondary/30 group-hover:to-secondary/20 transition-smooth">
                    <Leaf className="w-8 h-8 text-secondary" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3">
                  AI Recommendations
                </h3>
                <p className="text-muted-foreground leading-relaxed font-medium">
                  Advanced ML models deliver personalized nutrient recommendations based on real-time soil data and crop genetics.
                </p>
              </Card>

              {/* Feature 3 */}
              <Card className="p-8 border border-border hover:border-tertiary/50 hover:shadow-elevation-3 transition-smooth bg-card/50 group">
                <div className="mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-tertiary/20 to-tertiary/10 rounded-xl flex items-center justify-center group-hover:from-tertiary/30 group-hover:to-tertiary/20 transition-smooth">
                    <Camera className="w-8 h-8 text-tertiary" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3">
                  Vision Analytics
                </h3>
                <p className="text-muted-foreground leading-relaxed font-medium">
                  Computer vision technology identifies crop deficiencies from leaf images with 98% accuracy within seconds.
                </p>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="px-6 py-32 md:py-48 bg-gradient-primary text-primary-foreground border-t border-border">
          <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
            <div className="space-y-4">
              <h2 className="text-5xl md:text-6xl font-bold text-balance leading-tight">
                Transform Your Agriculture Operations Today
              </h2>
              <p className="text-xl md:text-2xl text-primary-foreground/90 font-medium">
                Join leading agricultural enterprises leveraging AI for smarter farming decisions and sustainable growth.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/dashboard" className="group">
                <Button size="lg" variant="secondary" className="gap-2 shadow-elevation-2">
                  <span>Start Free Trial</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="gap-2 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent">
                Schedule Demo
              </Button>
            </div>
          </div>
        </section>
      </main>

      <LandingFooter />
    </div>
  )
}
