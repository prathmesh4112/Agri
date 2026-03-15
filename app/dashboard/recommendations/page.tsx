'use client'

import { useEffect, useState } from 'react'
import { Card } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { AlertTriangle } from 'lucide-react'

interface RecommendationData {
  current: {
    sensor: {
      soil_moisture: number
      temperature: number
      humidity: number
    }
    crop: {
      name: string
      day: number
    }
    recommendation: {
      irrigationStatus: string
      irrigationMessage: string
      fertilizerType: string
      fertilizerMessage: string
      soilCondition: string
    }
  }
  history: {
    id: number
    soil_moisture: number
    temperature: number
    humidity: number
    irrigation_status: string
    irrigation_message: string
    fertilizer_type: string
    fertilizer_message: string
    soil_condition: string
    created_at: string
  }[]
}

export default function Recommendations() {
  const [data, setData] = useState<RecommendationData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/recommendations')
      .then((res) => res.json())
      .then((json) => {
        setData(json)
        setLoading(false)
      })
      .catch((err) => {
        console.error(err)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full p-6">
        <p className="text-muted-foreground">Loading recommendations...</p>
      </div>
    )
  }

  if (!data) {
    return (
      <div className="flex items-center justify-center h-full p-6">
        <p className="text-muted-foreground">No data available.</p>
      </div>
    )
  }

  const { current, history } = data
  const isIrrigationNeeded = current.recommendation.irrigationStatus === 'needed'
  const isIrrigationAvoid = current.recommendation.irrigationStatus === 'avoid'

  // Build table rows from real sensor + recommendation data
  const tableRows = [
    {
      parameter: 'Soil Moisture',
      current: `${current.sensor.soil_moisture}%`,
      status: current.recommendation.soilCondition,
      recommendation: current.recommendation.irrigationMessage,
      critical: isIrrigationNeeded || isIrrigationAvoid,
    },
    {
      parameter: 'Temperature',
      current: `${current.sensor.temperature}°C`,
      status: current.sensor.temperature > 35 ? 'High' : current.sensor.temperature < 15 ? 'Low' : 'Normal',
      recommendation: current.sensor.temperature > 35
        ? 'High temperature detected. Consider shade or irrigation.'
        : current.sensor.temperature < 15
        ? 'Low temperature. Protect crops from frost.'
        : 'Temperature is within optimal range.',
      critical: current.sensor.temperature > 35 || current.sensor.temperature < 15,
    },
    {
      parameter: 'Humidity',
      current: `${current.sensor.humidity}%`,
      status: current.sensor.humidity > 80 ? 'High' : current.sensor.humidity < 40 ? 'Low' : 'Normal',
      recommendation: current.sensor.humidity > 80
        ? 'High humidity. Watch for fungal disease.'
        : current.sensor.humidity < 40
        ? 'Low humidity. Consider irrigation.'
        : 'Humidity is within optimal range.',
      critical: current.sensor.humidity > 80 || current.sensor.humidity < 40,
    },
    {
      parameter: 'Fertilizer',
      current: `Day ${current.crop.day}`,
      status: current.recommendation.fertilizerType,
      recommendation: current.recommendation.fertilizerMessage,
      critical: false,
    },
  ]

  const criticalCount = tableRows.filter((r) => r.critical).length

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="border-b border-border bg-background p-6">
        <h1 className="text-3xl font-bold text-foreground">
          Nutrient Recommendations
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          AI-powered recommendations for {current.crop.name} — Day {current.crop.day}
        </p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-6">
        <div className="max-w-6xl space-y-6">

          {/* Critical Alert */}
          {criticalCount > 0 && (
            <Alert className="border-amber-200 bg-amber-50">
              <AlertTriangle className="h-4 w-4 text-amber-600" />
              <AlertDescription className="text-amber-800">
                <strong>{criticalCount} issue(s) detected.</strong> Immediate action recommended.
              </AlertDescription>
            </Alert>
          )}

          {/* Current Recommendations Table */}
          <Card className="overflow-hidden">
            <Table>
              <TableHeader className="bg-muted">
                <TableRow>
                  <TableHead className="font-semibold">Parameter</TableHead>
                  <TableHead className="font-semibold">Current Value</TableHead>
                  <TableHead className="font-semibold">Status</TableHead>
                  <TableHead className="font-semibold">Recommendation</TableHead>
                  <TableHead className="font-semibold text-center">Alert</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tableRows.map((row) => (
                  <TableRow
                    key={row.parameter}
                    className={row.critical ? 'bg-red-50' : undefined}
                  >
                    <TableCell className="font-medium">{row.parameter}</TableCell>
                    <TableCell>{row.current}</TableCell>
                    <TableCell>{row.status}</TableCell>
                    <TableCell>{row.recommendation}</TableCell>
                    <TableCell className="text-center">
                      <Badge variant={row.critical ? 'destructive' : 'secondary'}>
                        {row.critical ? 'Action Needed' : 'Good'}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>

          {/* Recommendation History */}
          {history.length > 0 && (
            <Card className="overflow-hidden">
              <div className="p-4 border-b border-border">
                <h3 className="font-semibold text-foreground">Recent History</h3>
                <p className="text-sm text-muted-foreground">Last {history.length} recommendations</p>
              </div>
              <Table>
                <TableHeader className="bg-muted">
                  <TableRow>
                    <TableHead className="font-semibold">Time</TableHead>
                    <TableHead className="font-semibold">Moisture</TableHead>
                    <TableHead className="font-semibold">Temp</TableHead>
                    <TableHead className="font-semibold">Humidity</TableHead>
                    <TableHead className="font-semibold">Irrigation</TableHead>
                    <TableHead className="font-semibold">Fertilizer</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {history.map((row) => (
                    <TableRow key={row.id}>
                      <TableCell className="text-xs text-muted-foreground">
                        {new Date(row.created_at).toLocaleString('en-IN')}
                      </TableCell>
                      <TableCell>{row.soil_moisture}%</TableCell>
                      <TableCell>{row.temperature}°C</TableCell>
                      <TableCell>{row.humidity}%</TableCell>
                      <TableCell>
                        <Badge variant={row.irrigation_status === 'needed' ? 'destructive' : 'secondary'}>
                          {row.irrigation_status}
                        </Badge>
                      </TableCell>
                      <TableCell>{row.fertilizer_type}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </Card>
          )}

          {/* Guidelines */}
          <Card className="p-6 border-l-4 border-l-primary bg-primary/5">
            <h3 className="font-semibold text-foreground mb-4">
              Application Guidelines
            </h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex gap-3">
                <span className="text-primary font-bold">1.</span>
                <span>Apply critical deficiency fertilizers within 3-5 days</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold">2.</span>
                <span>Ensure soil moisture is 60-70% before application</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold">3.</span>
                <span>Water the field 2 days after fertilizer application</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold">4.</span>
                <span>Retest soil after 2 weeks to monitor nutrient levels</span>
              </li>
            </ul>
          </Card>

        </div>
      </div>
    </div>
  )
}