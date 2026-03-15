'use client'

import { useEffect, useState } from 'react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useAutoRefresh } from '@/hooks/useAutoRefresh'
import {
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
import { TrendingUp, Activity } from 'lucide-react'

interface Reading {
  id: number
  soil_moisture: number
  temperature: number
  humidity: number
  created_at: string
}

const cropHealthData = [
  { name: 'Healthy', value: 72, fill: '#22c55e' },
  { name: 'At Risk', value: 18, fill: '#f59e0b' },
  { name: 'Critical', value: 10, fill: '#ef4444' },
]

const CustomTooltip = (props: any) => {
  const { active, payload, label } = props
  if (active && payload && payload.length) {
    return (
      <div style={{
        backgroundColor: '#1a1a1a',
        border: '1px solid #333',
        borderRadius: '8px',
        padding: '10px 14px',
      }}>
        <p style={{ fontSize: '13px', fontWeight: 600, color: '#ffffff', marginBottom: '4px' }}>
          {label}
        </p>
        {payload.map((entry: any, index: number) => (
          <p key={index} style={{ fontSize: '12px', color: entry.color, margin: '2px 0' }}>
            {entry.name}: <strong style={{ color: '#ffffff' }}>{entry.value}</strong>
          </p>
        ))}
      </div>
    )
  }
  return null
}

export function AnalyticsDashboard() {
  const [readings, setReadings] = useState<Reading[]>([])
  const [loading, setLoading] = useState(true)

const fetchReadings = () => {
  fetch('/api/history')
    .then((res) => res.json())
    .then((json) => {
      setReadings([...json.readings].reverse())
      setLoading(false)
    })
    .catch((err) => {
      console.error(err)
      setLoading(false)
    })
}

useAutoRefresh(fetchReadings, 30000)


  // Time series — oldest to newest
  const timeSeriesData = readings.map((r, index) => ({
    time: `R${index + 1}`,
    fullTime: new Date(r.created_at).toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
    }),
    moisture: r.soil_moisture,
    temperature: r.temperature,
    humidity: r.humidity,
  }))

  // Latest reading — first item from original DESC order = newest
  const latest = readings.length > 0 ? readings[readings.length - 1] : null
  const nutrientLevels = latest ? [
    { name: 'Moisture', value: latest.soil_moisture, unit: '%' },
    { name: 'Temperature', value: latest.temperature, unit: '°C' },
    { name: 'Humidity', value: latest.humidity, unit: '%' },
  ] : []

  return (
    <div className="space-y-6">

      {/* Soil Metrics Trend */}
      <Card className="p-6 border border-border shadow-elevation-1 hover:shadow-elevation-2 transition-smooth">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                <Activity className="w-5 h-5 text-primary" />
                Soil Metrics Trend
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                Historical sensor readings
              </p>
            </div>
            <Badge variant="secondary" className="bg-success/10 text-success border-success/20">
              {loading ? 'Loading...' : `${readings.length} readings`}
            </Badge>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <ComposedChart data={timeSeriesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis
                dataKey="time"
                stroke="hsl(var(--muted-foreground))"
                style={{ fontSize: '12px' }}
              />
              <YAxis
                stroke="hsl(var(--muted-foreground))"
                style={{ fontSize: '12px' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Area
                type="monotone"
                dataKey="moisture"
                fill="#16a34a33"
                stroke="#16a34a"
                name="Moisture (%)"
                isAnimationActive={true}
              />
              <Area
                type="monotone"
                dataKey="humidity"
                fill="#3b82f633"
                stroke="#3b82f6"
                name="Humidity (%)"
                isAnimationActive={true}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Latest Reading Bar Chart */}
        <Card className="p-6 border border-border shadow-elevation-1 lg:col-span-2">
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-foreground">
                Latest Sensor Reading
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                {latest
                  ? `Recorded at ${new Date(latest.created_at).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}`
                  : 'No data'}
              </p>
            </div>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={nutrientLevels}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis
                  dataKey="name"
                  stroke="hsl(var(--muted-foreground))"
                  style={{ fontSize: '12px' }}
                />
                <YAxis
                  stroke="hsl(var(--muted-foreground))"
                  style={{ fontSize: '12px' }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar
                  dataKey="value"
                  fill="#16a34a"
                  radius={[8, 8, 0, 0]}
                  name="Value"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Crop Health Pie */}
        <Card className="p-6 border border-border shadow-elevation-1">
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-foreground">Crop Health</h3>
              <p className="text-sm text-muted-foreground mt-1">Field-wide distribution</p>
            </div>
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={cropHealthData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={80}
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
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: item.fill }}
                    />
                    <span className="text-muted-foreground">{item.name}</span>
                  </div>
                  <span className="font-semibold text-foreground">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Temperature Trend */}
      <Card className="p-6 border border-border shadow-elevation-1">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                Temperature Trend
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                Temperature readings over time
              </p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={timeSeriesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis
                dataKey="time"
                stroke="hsl(var(--muted-foreground))"
                style={{ fontSize: '12px' }}
              />
              <YAxis
                stroke="hsl(var(--muted-foreground))"
                style={{ fontSize: '12px' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Bar
                dataKey="temperature"
                fill="#f59e0b"
                name="Temperature (°C)"
                radius={[8, 8, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>

    </div>
  )
}