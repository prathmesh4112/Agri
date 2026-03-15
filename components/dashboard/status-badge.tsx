import { AlertCircle, CheckCircle, AlertTriangle } from 'lucide-react'
import { cn } from '@/lib/utils'

type SoilHealthStatus = 'good' | 'moderate' | 'poor'

interface StatusBadgeProps {
  status: SoilHealthStatus
}

const statusConfig = {
  good: {
    label: 'Soil Health: Good',
    icon: CheckCircle,
    bg: 'bg-green-50',
    border: 'border-green-200',
    text: 'text-green-700',
  },
  moderate: {
    label: 'Soil Health: Moderate',
    icon: AlertTriangle,
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    text: 'text-amber-700',
  },
  poor: {
    label: 'Soil Health: Poor',
    icon: AlertCircle,
    bg: 'bg-red-50',
    border: 'border-red-200',
    text: 'text-red-700',
  },
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const config = statusConfig[status]
  const Icon = config.icon

  return (
    <div
      className={cn(
        'flex items-center gap-3 px-4 py-2 rounded-lg border-2',
        config.bg,
        config.border,
        config.text
      )}
    >
      <Icon className="w-5 h-5" />
      <span className="font-semibold">{config.label}</span>
    </div>
  )
}
