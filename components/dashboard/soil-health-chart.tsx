'use client'

import { useEffect, useState } from 'react'
import { Card } from '@/components/ui/card'
import { useAutoRefresh } from '@/hooks/useAutoRefresh'
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

interface Reading {
  id: number
  soil_moisture: number
  temperature: number
  humidity: number
  created_at: string
}

export function SoilHealthChart() {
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

  // Use reading ID as label since mock data has same timestamp
  const chartData = readings.map((r, index) => ({
    time: `Reading ${index + 1}`,
    moisture: r.soil_moisture,
    temperature: r.temperature,
    humidity: r.humidity,
  }))

  return (
    <Card className="p-6">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-foreground">
          Soil Metrics Over Time
        </h2>
        <p className="text-sm text-muted-foreground mt-1">
          {loading ? 'Loading data...' : `${readings.length} readings from database`}
        </p>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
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
          <Tooltip
  contentStyle={{
    backgroundColor: '#1a1a1a',
    border: '1px solid #333',
    borderRadius: '8px',
    color: '#ffffff',
  }}
  labelStyle={{ color: '#ffffff', fontWeight: 600 }}
  itemStyle={{ color: '#ffffff' }}
/>
          <Legend />
          <Line
            type="monotone"
            dataKey="moisture"
            stroke="hsl(var(--primary))"
            strokeWidth={2}
            dot={{ r: 4 }}
            activeDot={{ r: 6 }}
            name="Moisture (%)"
          />
          <Line
            type="monotone"
            dataKey="temperature"
            stroke="#f59e0b"
            strokeWidth={2}
            dot={{ r: 4 }}
            activeDot={{ r: 6 }}
            name="Temperature (°C)"
          />
          <Line
            type="monotone"
            dataKey="humidity"
            stroke="#3b82f6"
            strokeWidth={2}
            dot={{ r: 4 }}
            activeDot={{ r: 6 }}
            name="Humidity (%)"
          />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  )
}