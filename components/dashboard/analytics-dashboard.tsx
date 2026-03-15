'use client'

import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ComposedChart,
} from 'recharts'
import { TrendingUp, AlertCircle, Activity } from 'lucide-react'

const timeSeriesData = [
  { time: '00:00', moisture: 58, ph: 6.7, nitrogen: 40, phosphorus: 35 },
  { time: '04:00', moisture: 62, ph: 6.8, nitrogen: 41, phosphorus: 36 },
  { time: '08:00', moisture: 65, ph: 6.9, nitrogen: 42, phosphorus: 37 },
  { time: '12:00', moisture: 70, ph: 6.8, nitrogen: 43, phosphorus: 38 },
  { time: '16:00', moisture: 68, ph: 6.7, nitrogen: 42, phosphorus: 37 },
  { time: '20:00', moisture: 72, ph: 6.8, nitrogen: 44, phosphorus: 39 },
  { time: '24:00', moisture: 68, ph: 6.9, nitrogen: 42, phosphorus: 37 },
]

const nutrientLevels = [
  { name: 'Nitrogen', value: 42, status: 'optimal' },
  { name: 'Phosphorus', value: 37, status: 'optimal' },
  { name: 'Potassium', value: 45, status: 'high' },
  { name: 'Calcium', value: 28, status: 'optimal' },
]

const cropHealthData = [
  { name: 'Healthy', value: 72, fill: 'hsl(var(--success))' },
  { name: 'At Risk', value: 18, fill: 'hsl(var(--warning))' },
  { name: 'Critical', value: 10, fill: 'hsl(var(--error))' },
]

const fieldComparison = [
  { field: 'Field A', soilHealth: 85, cropHealth: 78, moisture: 65 },
  { field: 'Field B', soilHealth: 72, cropHealth: 68, moisture: 58 },
  { field: 'Field C', soilHealth: 90, cropHealth: 87, moisture: 72 },
  { field: 'Field D', soilHealth: 68, cropHealth: 71, moisture: 55 },
]

const CustomTooltip = (props: any) => {
  const { active, payload, label } = props
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-lg p-3 shadow-elevation-3">
        <p className="text-sm font-semibold text-foreground">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-xs" style={{ color: entry.color }}>
            {entry.name}: {entry.value}
          </p>
        ))}
      </div>
    )
  }
  return null
}

export function AnalyticsDashboard() {
  return (
    <div className="space-y-6">
      {/* Time Series - Soil Metrics */}
      <Card className="p-6 border border-border shadow-elevation-1 hover:shadow-elevation-2 transition-smooth">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                <Activity className="w-5 h-5 text-primary" />
                Soil Metrics Trend
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                24-hour real-time monitoring data
              </p>
            </div>
            <Badge variant="secondary" className="bg-success/10 text-success border-success/20">
              Live Data
            </Badge>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <ComposedChart data={timeSeriesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" style={{ fontSize: '12px' }} />
              <YAxis stroke="hsl(var(--muted-foreground))" style={{ fontSize: '12px' }} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Area
                type="monotone"
                dataKey="moisture"
                fill="hsl(var(--primary)/0.2)"
                stroke="hsl(var(--primary))"
                name="Moisture (%)"
                isAnimationActive={true}
              />
              <Line
                type="monotone"
                dataKey="ph"
                stroke="hsl(var(--tertiary))"
                name="pH Level"
                strokeWidth={2}
                dot={false}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Nutrient Levels Bar Chart */}
        <Card className="p-6 border border-border shadow-elevation-1 lg:col-span-2">
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-foreground">
                Nutrient Levels
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                Current soil nutrient composition
              </p>
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={nutrientLevels}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" style={{ fontSize: '12px' }} />
                <YAxis stroke="hsl(var(--muted-foreground))" style={{ fontSize: '12px' }} />
                <Tooltip content={<CustomTooltip />} />
                <Bar
                  dataKey="value"
                  fill="hsl(var(--primary))"
                  radius={[8, 8, 0, 0]}
                  name="mg/kg"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Crop Health Distribution */}
        <Card className="p-6 border border-border shadow-elevation-1">
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-foreground">
                Crop Health
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                Field-wide distribution
              </p>
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={cropHealthData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {cropHealthData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 text-sm">
              {cropHealthData.map((item) => (
                <div key={item.name} className="flex items-center justify-between">
                  <span className="text-muted-foreground">{item.name}</span>
                  <span className="font-semibold text-foreground">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Field Comparison */}
      <Card className="p-6 border border-border shadow-elevation-1">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                Field Performance Comparison
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                Comparative analysis across managed fields
              </p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={fieldComparison}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="field" stroke="hsl(var(--muted-foreground))" style={{ fontSize: '12px' }} />
              <YAxis stroke="hsl(var(--muted-foreground))" style={{ fontSize: '12px' }} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Bar dataKey="soilHealth" fill="hsl(var(--primary))" name="Soil Health" radius={[8, 8, 0, 0]} />
              <Bar dataKey="cropHealth" fill="hsl(var(--secondary))" name="Crop Health" radius={[8, 8, 0, 0]} />
              <Bar dataKey="moisture" fill="hsl(var(--info))" name="Moisture %" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  )
}
