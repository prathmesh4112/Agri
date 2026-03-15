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
import { Badge } from '@/components/ui/badge'

interface Reading {
  id: number
  soil_moisture: number
  temperature: number
  humidity: number
  created_at: string
}

const getMoistureStatus = (value: number) => {
  if (value < 30) return <Badge variant="destructive">Dry</Badge>
  if (value <= 60) return <Badge variant="secondary" className="bg-green-100 text-green-800">Optimal</Badge>
  return <Badge variant="secondary" className="bg-blue-100 text-blue-800">Wet</Badge>
}

const getTempStatus = (value: number) => {
  if (value > 35) return <Badge variant="destructive">High</Badge>
  if (value < 15) return <Badge variant="destructive">Low</Badge>
  return <Badge variant="secondary" className="bg-green-100 text-green-800">Normal</Badge>
}

const getHumidityStatus = (value: number) => {
  if (value > 80) return <Badge variant="destructive">High</Badge>
  if (value < 40) return <Badge variant="destructive">Low</Badge>
  return <Badge variant="secondary" className="bg-green-100 text-green-800">Normal</Badge>
}

export default function SoilData() {
  const [readings, setReadings] = useState<Reading[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/history')
      .then((res) => res.json())
      .then((json) => {
        setReadings(json.readings)
        setLoading(false)
      })
      .catch((err) => {
        console.error(err)
        setLoading(false)
      })
  }, [])

  // Latest reading is first item (DESC order)
  const latest = readings[0]

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="border-b border-border bg-background p-6">
        <h1 className="text-3xl font-bold text-foreground">Soil Data Log</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Historical soil measurements from ESP32 sensors
        </p>
      </div>

      <div className="flex-1 overflow-auto p-6">
        <div className="max-w-full space-y-6">

          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="p-6">
              <p className="text-sm font-medium text-muted-foreground mb-2">
                Latest Moisture
              </p>
              <p className="text-3xl font-bold text-foreground">
                {loading ? '...' : `${latest?.soil_moisture ?? '--'}%`}
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                Optimal range: 30–60%
              </p>
            </Card>

            <Card className="p-6">
              <p className="text-sm font-medium text-muted-foreground mb-2">
                Latest Temperature
              </p>
              <p className="text-3xl font-bold text-foreground">
                {loading ? '...' : `${latest?.temperature ?? '--'}°C`}
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                Optimal range: 15–35°C
              </p>
            </Card>

            <Card className="p-6">
              <p className="text-sm font-medium text-muted-foreground mb-2">
                Latest Humidity
              </p>
              <p className="text-3xl font-bold text-foreground">
                {loading ? '...' : `${latest?.humidity ?? '--'}%`}
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                Optimal range: 40–80%
              </p>
            </Card>
          </div>

          {/* Data Table */}
          <Card className="overflow-hidden">
            <div className="p-4 border-b border-border flex items-center justify-between">
              <h3 className="font-semibold text-foreground">All Readings</h3>
              <Badge variant="secondary">
                {loading ? 'Loading...' : `${readings.length} records`}
              </Badge>
            </div>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-muted">
                  <TableRow>
                    <TableHead className="font-semibold">#</TableHead>
                    <TableHead className="font-semibold">Timestamp</TableHead>
                    <TableHead className="font-semibold text-center">Moisture</TableHead>
                    <TableHead className="font-semibold text-center">Status</TableHead>
                    <TableHead className="font-semibold text-center">Temperature</TableHead>
                    <TableHead className="font-semibold text-center">Status</TableHead>
                    <TableHead className="font-semibold text-center">Humidity</TableHead>
                    <TableHead className="font-semibold text-center">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {loading ? (
                    <TableRow>
                      <TableCell colSpan={8} className="text-center text-muted-foreground py-8">
                        Loading data...
                      </TableCell>
                    </TableRow>
                  ) : readings.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={8} className="text-center text-muted-foreground py-8">
                        No readings found.
                      </TableCell>
                    </TableRow>
                  ) : (
                    readings.map((row, idx) => (
                      <TableRow key={row.id} className={idx === 0 ? 'bg-primary/5' : undefined}>
                        <TableCell className="text-muted-foreground text-xs">{row.id}</TableCell>
                        <TableCell className="font-medium text-sm">
                          {new Date(row.created_at).toLocaleString('en-IN', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                          {idx === 0 && (
                            <Badge className="ml-2 bg-primary/10 text-primary text-xs">Latest</Badge>
                          )}
                        </TableCell>
                        <TableCell className="text-center font-medium">
                          {row.soil_moisture}%
                        </TableCell>
                        <TableCell className="text-center">
                          {getMoistureStatus(row.soil_moisture)}
                        </TableCell>
                        <TableCell className="text-center font-medium">
                          {row.temperature}°C
                        </TableCell>
                        <TableCell className="text-center">
                          {getTempStatus(row.temperature)}
                        </TableCell>
                        <TableCell className="text-center font-medium">
                          {row.humidity}%
                        </TableCell>
                        <TableCell className="text-center">
                          {getHumidityStatus(row.humidity)}
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </Card>

          {/* Legend */}
          <Card className="p-6 bg-muted/50">
            <h3 className="font-semibold text-foreground mb-4">Parameter Reference</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div>
                <p className="font-medium text-foreground mb-1">Moisture (%)</p>
                <p className="text-muted-foreground">Soil water content. Optimal: 30–60%</p>
              </div>
              <div>
                <p className="font-medium text-foreground mb-1">Temperature (°C)</p>
                <p className="text-muted-foreground">Soil temperature. Optimal: 15–35°C</p>
              </div>
              <div>
                <p className="font-medium text-foreground mb-1">Humidity (%)</p>
                <p className="text-muted-foreground">Air humidity. Optimal: 40–80%</p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground mt-4 border-t border-border pt-4">
              Note: pH, NPK and EC sensors will be added in the next hardware iteration. Data will automatically appear here once connected.
            </p>
          </Card>

        </div>
      </div>
    </div>
  )
}