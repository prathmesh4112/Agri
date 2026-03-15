'use client'

import { Card } from '@/components/ui/card'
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

const chartData = [
  {
    time: '00:00',
    moisture: 58,
    ph: 6.7,
  },
  {
    time: '04:00',
    moisture: 62,
    ph: 6.8,
  },
  {
    time: '08:00',
    moisture: 65,
    ph: 6.9,
  },
  {
    time: '12:00',
    moisture: 70,
    ph: 6.8,
  },
  {
    time: '16:00',
    moisture: 68,
    ph: 6.7,
  },
  {
    time: '20:00',
    moisture: 72,
    ph: 6.8,
  },
  {
    time: '24:00',
    moisture: 68,
    ph: 6.9,
  },
]

export function SoilHealthChart() {
  return (
    <Card className="p-6">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-foreground">
          Soil Metrics Over Time
        </h2>
        <p className="text-sm text-muted-foreground mt-1">
          Last 24 hours monitoring data
        </p>
      </div>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="time" stroke="#888" />
          <YAxis stroke="#888" />
          <Tooltip
            contentStyle={{
              backgroundColor: '#fff',
              border: '1px solid #ccc',
              borderRadius: '6px',
            }}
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
            dataKey="ph"
            stroke="hsl(var(--secondary))"
            strokeWidth={2}
            dot={{ r: 4 }}
            activeDot={{ r: 6 }}
            name="pH Level"
          />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  )
}
