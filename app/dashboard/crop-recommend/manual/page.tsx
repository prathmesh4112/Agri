'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Sprout, FlaskConical } from 'lucide-react'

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
  manualData: {
    ph: number
    nitrogen: number
    phosphorus: number
    potassium: number
  }
}

export default function ManualCropRecommend() {
  const [form, setForm] = useState({
    ph: '',
    nitrogen: '',
    phosphorus: '',
    potassium: '',
  })
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<ResultData | null>(null)
  const [error, setError] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const getRecommendation = async () => {
    if (!form.ph || !form.nitrogen || !form.phosphorus || !form.potassium) {
      setError('Please fill in all fields.')
      return
    }

    setLoading(true)
    setError('')
    setResult(null)

    try {
      const res = await fetch('/api/crop-recommend', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'manual',
          ph: parseFloat(form.ph),
          nitrogen: parseFloat(form.nitrogen),
          phosphorus: parseFloat(form.phosphorus),
          potassium: parseFloat(form.potassium),
        }),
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
          <FlaskConical className="w-7 h-7 text-primary" />
          Crop Recommendation
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Enter manual soil test values + live sensor data for best accuracy
        </p>
      </div>

      <div className="flex-1 overflow-auto p-8 space-y-6">

        {/* Form */}
        <Card className="p-6 space-y-6">
          <h2 className="text-lg font-semibold text-foreground">
            Enter Soil Test Results
          </h2>
          <p className="text-sm text-muted-foreground -mt-4">
            Use a manual soil test kit (available at any agri store) to get these values.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Soil pH (0 - 14)
              </label>
              <input
                type="number"
                name="ph"
                value={form.ph}
                onChange={handleChange}
                placeholder="e.g. 6.5"
                min="0"
                max="14"
                step="0.1"
                className="w-full border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Nitrogen — N (mg/kg)
              </label>
              <input
                type="number"
                name="nitrogen"
                value={form.nitrogen}
                onChange={handleChange}
                placeholder="e.g. 40"
                min="0"
                className="w-full border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Phosphorus — P (mg/kg)
              </label>
              <input
                type="number"
                name="phosphorus"
                value={form.phosphorus}
                onChange={handleChange}
                placeholder="e.g. 30"
                min="0"
                className="w-full border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
              />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">
                Potassium — K (mg/kg)
              </label>
              <input
                type="number"
                name="potassium"
                value={form.potassium}
                onChange={handleChange}
                placeholder="e.g. 150"
                min="0"
                className="w-full border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary bg-background text-foreground"
              />
            </div>
          </div>

          {error && (
            <p className="text-sm text-red-600">{error}</p>
          )}

          <button
            onClick={getRecommendation}
            disabled={loading}
            className="bg-primary text-primary-foreground px-6 py-3 rounded-xl font-medium hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Analysing soil...' : 'Get Crop Recommendation'}
          </button>
        </Card>

        {/* Results */}
        {result && (
          <div className="space-y-4">
            {/* Data used */}
            <div className="grid grid-cols-3 md:grid-cols-7 gap-3">
              <Card className="p-3 text-center">
                <p className="text-xs text-muted-foreground mb-1">Moisture</p>
                <p className="text-lg font-bold text-primary">{result.sensorData.moisture}%</p>
              </Card>
              <Card className="p-3 text-center">
                <p className="text-xs text-muted-foreground mb-1">Temp</p>
                <p className="text-lg font-bold text-primary">{result.sensorData.temperature}°C</p>
              </Card>
              <Card className="p-3 text-center">
                <p className="text-xs text-muted-foreground mb-1">Humidity</p>
                <p className="text-lg font-bold text-primary">{result.sensorData.humidity}%</p>
              </Card>
              <Card className="p-3 text-center">
                <p className="text-xs text-muted-foreground mb-1">pH</p>
                <p className="text-lg font-bold text-primary">{result.manualData.ph}</p>
              </Card>
              <Card className="p-3 text-center">
                <p className="text-xs text-muted-foreground mb-1">N</p>
                <p className="text-lg font-bold text-primary">{result.manualData.nitrogen}</p>
              </Card>
              <Card className="p-3 text-center">
                <p className="text-xs text-muted-foreground mb-1">P</p>
                <p className="text-lg font-bold text-primary">{result.manualData.phosphorus}</p>
              </Card>
              <Card className="p-3 text-center">
                <p className="text-xs text-muted-foreground mb-1">K</p>
                <p className="text-lg font-bold text-primary">{result.manualData.potassium}</p>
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