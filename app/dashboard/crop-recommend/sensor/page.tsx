'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Sprout, Droplets, Thermometer, Wind } from 'lucide-react'

interface CropResult {
  crop: string
  reason: string
  yield: string
}

interface ResultData {
  recommendations: CropResult[]
  sensorData: {
    moisture: number
    temperature: number
    humidity: number
  }
}

export default function SensorCropRecommend() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<ResultData | null>(null)
  const [error, setError] = useState('')

  const getRecommendation = async () => {
    setLoading(true)
    setError('')
    setResult(null)

    try {
      const res = await fetch('/api/crop-recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: 'sensor' }),
      })

      const data = await res.json()

      if (data.error) {
        setError(data.error)
      } else {
        setResult(data)
      }
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const yieldColor = (y: string) => {
    if (y === 'High') return 'bg-green-100 text-green-800 border-green-200'
    if (y === 'Medium') return 'bg-yellow-100 text-yellow-800 border-yellow-200'
    return 'bg-red-100 text-red-800 border-red-200'
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="border-b border-border bg-background px-8 py-6">
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-3">
          <Sprout className="w-7 h-7 text-primary" />
          Crop Recommendation
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Based on live ESP32 sensor data only
        </p>
      </div>

      <div className="flex-1 overflow-auto p-8 space-y-6">

        {/* Info Card */}
        <Card className="p-6 bg-primary/5 border-primary/20">
          <p className="text-sm text-muted-foreground mb-4">
            This recommendation uses only your live IoT sensor readings —
            soil moisture, temperature and humidity. Click below to analyse.
          </p>
          <div className="flex gap-3 flex-wrap mb-6">
            <div className="flex items-center gap-2 bg-background rounded-lg px-4 py-2 border border-border">
              <Droplets className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">Soil Moisture</span>
            </div>
            <div className="flex items-center gap-2 bg-background rounded-lg px-4 py-2 border border-border">
              <Thermometer className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">Temperature</span>
            </div>
            <div className="flex items-center gap-2 bg-background rounded-lg px-4 py-2 border border-border">
              <Wind className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">Humidity</span>
            </div>
          </div>

          <button
            onClick={getRecommendation}
            disabled={loading}
            className="bg-primary text-primary-foreground px-6 py-3 rounded-xl font-medium hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Analysing soil...' : 'Get Crop Recommendation'}
          </button>
        </Card>

        {/* Error */}
        {error && (
          <Card className="p-4 border-red-200 bg-red-50">
            <p className="text-sm text-red-700">{error}</p>
          </Card>
        )}

        {/* Results */}
        {result && (
          <div className="space-y-4">
            {/* Sensor readings used */}
            <div className="grid grid-cols-3 gap-4">
              <Card className="p-4 text-center">
                <p className="text-xs text-muted-foreground mb-1">Soil Moisture</p>
                <p className="text-2xl font-bold text-primary">{result.sensorData.moisture}%</p>
              </Card>
              <Card className="p-4 text-center">
                <p className="text-xs text-muted-foreground mb-1">Temperature</p>
                <p className="text-2xl font-bold text-primary">{result.sensorData.temperature}°C</p>
              </Card>
              <Card className="p-4 text-center">
                <p className="text-xs text-muted-foreground mb-1">Humidity</p>
                <p className="text-2xl font-bold text-primary">{result.sensorData.humidity}%</p>
              </Card>
            </div>

            {/* Crop cards */}
            <h2 className="text-lg font-semibold text-foreground">Recommended Crops</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {result.recommendations.map((rec, i) => (
                <Card key={i} className="p-6 space-y-3 border-border hover:shadow-md transition-shadow">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">
                        {i === 0 ? '🥇' : i === 1 ? '🥈' : '🥉'}
                      </span>
                      <h3 className="text-lg font-bold text-foreground">{rec.crop}</h3>
                    </div>
                    <Badge className={yieldColor(rec.yield)}>
                      {rec.yield} yield
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{rec.reason}</p>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}