import { MetricCard } from '@/components/dashboard/metric-card'
import { AnalyticsDashboard } from '@/components/dashboard/analytics-dashboard'
import { StatusBadge } from '@/components/dashboard/status-badge'
import { Droplets, Leaf, Zap, Activity } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import SoilHealthChart from '@/components/dashboard/soil-health-chart' // Declare the SoilHealthChart variable

export default function Dashboard() {
  return (
    <div className="flex-1 overflow-auto">
      {/* Page Header */}
      <div className="sticky top-0 z-40 border-b border-border bg-card/50 backdrop-blur supports-[backdrop-filter]:bg-background/50 px-8 py-6 shadow-elevation-1">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-foreground flex items-center gap-3">
              <Activity className="w-8 h-8 text-primary" />
              Field Analytics
            </h1>
            <p className="text-lg text-muted-foreground mt-2 font-medium">
              Real-time soil and crop monitoring with AI insights
            </p>
          </div>
          <div className="flex items-center gap-3">
            <StatusBadge status="good" />
            <Badge className="bg-success/10 text-success border-success/20 px-4 py-2">
              <span className="w-2 h-2 bg-success rounded-full mr-2" />
              Live Monitoring
            </Badge>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 space-y-8">
        {/* Key Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          <MetricCard
            label="Soil Moisture"
            value={65}
            unit="%"
            icon={Droplets}
            status="optimal"
          />
          <MetricCard
            label="Soil pH"
            value={6.8}
            unit="pH"
            icon={Droplets}
            status="optimal"
          />
          <MetricCard
            label="Nitrogen (N)"
            value={42}
            unit="mg/kg"
            icon={Leaf}
            status="optimal"
          />
          <MetricCard
            label="Phosphorus (P)"
            value={37}
            unit="mg/kg"
            icon={Zap}
            status="optimal"
          />
          <MetricCard
            label="Potassium (K)"
            value={180}
            unit="mg/kg"
            icon={Leaf}
            status="optimal"
          />
        </div>

        {/* Advanced Analytics */}
        <AnalyticsDashboard />
      </div>
    </div>
  )
}
