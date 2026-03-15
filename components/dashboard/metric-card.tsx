import { Card } from '@/components/ui/card'
import { Type as type, type LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { TrendingUp, TrendingDown } from 'lucide-react'

interface MetricCardProps {
  label: string
  value: number | string
  unit: string
  icon: LucideIcon
  status: 'optimal' | 'warning' | 'critical'
  trend?: 'up' | 'down' | 'stable'
  change?: number
}

const statusColors = {
  optimal: {
    bg: 'bg-success/5 dark:bg-success/10',
    border: 'border-success/30',
    icon: 'text-success',
    badge: 'bg-success/10 text-success border-success/20',
  },
  warning: {
    bg: 'bg-warning/5 dark:bg-warning/10',
    border: 'border-warning/30',
    icon: 'text-warning',
    badge: 'bg-warning/10 text-warning border-warning/20',
  },
  critical: {
    bg: 'bg-error/5 dark:bg-error/10',
    border: 'border-error/30',
    icon: 'text-error',
    badge: 'bg-error/10 text-error border-error/20',
  },
}

const statusLabels = {
  optimal: 'Optimal',
  warning: 'Warning',
  critical: 'Critical',
}

export function MetricCard({
  label,
  value,
  unit,
  icon: Icon,
  status,
  trend = 'stable',
  change = 0,
}: MetricCardProps) {
  const colors = statusColors[status]

  return (
    <Card
      className={cn(
        'p-6 border transition-smooth group cursor-pointer',
        colors.bg,
        colors.border,
        'hover:border-primary/50 hover:shadow-elevation-2 dark:hover:shadow-elevation-1'
      )}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <p className="text-xs uppercase font-semibold text-muted-foreground tracking-wider mb-2">
            {label}
          </p>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl md:text-4xl font-bold text-foreground tabular-nums">
              {value}
            </span>
            <span className="text-xs md:text-sm text-muted-foreground font-medium">
              {unit}
            </span>
          </div>
        </div>
        <div className="flex-shrink-0">
          <div className="p-3 bg-card rounded-xl group-hover:bg-primary/10 transition-smooth">
            <Icon className={cn('w-5 h-5 md:w-6 md:h-6', colors.icon)} />
          </div>
        </div>
      </div>

      {/* Trend Indicator */}
      <div className="flex items-center justify-between pt-3 border-t border-border/50">
        <div className={cn('inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-semibold', colors.badge)}>
          {trend === 'up' && <TrendingUp className="w-3 h-3" />}
          {trend === 'down' && <TrendingDown className="w-3 h-3" />}
          <span>{statusLabels[status]}</span>
        </div>
        {change !== 0 && (
          <span className={cn('text-xs font-semibold', trend === 'up' ? 'text-success' : 'text-error')}>
            {trend === 'up' ? '+' : ''}{change}%
          </span>
        )}
      </div>
    </Card>
  )
}
