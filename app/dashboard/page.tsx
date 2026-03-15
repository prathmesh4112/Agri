'use client'

import { useState } from 'react'
import { MetricCard } from '@/components/dashboard/metric-card'
import { AnalyticsDashboard } from '@/components/dashboard/analytics-dashboard'
import { StatusBadge } from '@/components/dashboard/status-badge'
import { Droplets, Activity } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { useAutoRefresh } from '@/hooks/useAutoRefresh'

interface SensorData {
  sensor: {
    soil_moisture: number
    temperature: number
    humidity: number
    created_at: string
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

interface CropInfo {
  crop_name: string
  crop_day: number
}

export default function Dashboard() {
  const [data, setData] = useState<SensorData | null>(null)
  const [loading, setLoading] = useState(true)
  const [crop, setCrop] = useState<CropInfo | null>(null)
  const [cropForm, setCropForm] = useState({ crop_name: '', crop_day: '' })
  const [cropSaving, setCropSaving] = useState(false)
  const [cropEdit, setCropEdit] = useState(false)
  const [showSoilCheck, setShowSoilCheck] = useState(false)
  const [soilChecking, setSoilChecking] = useState(false)
  const [soilResult, setSoilResult] = useState<any>(null)
  const [soilError, setSoilError] = useState('')

  const fetchData = () => {
    fetch('/api/soil-metrics')
      .then((res) => res.json())
      .then((json) => {
        setData(json)
        setLoading(false)
      })
      .catch((err) => {
        console.error(err)
        setLoading(false)
      })

    fetch('/api/crop-info')
      .then((res) => res.json())
      .then((json) => {
        if (json.crop) {
          setCrop(json.crop)
          setCropForm({
            crop_name: json.crop.crop_name,
            crop_day: json.crop.crop_day.toString(),
          })
        }
      })
      .catch((err) => console.error(err))
  }

  useAutoRefresh(fetchData, 30000)

  const saveCrop = async () => {
    setCropSaving(true)
    try {
      const res = await fetch('/api/crop-info', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          crop_name: cropForm.crop_name,
          crop_day: parseInt(cropForm.crop_day),
        }),
      })
      const json = await res.json()
      if (json.crop) {
        setCrop(json.crop)
        setCropEdit(false)
      }
    } catch (err) {
      console.error(err)
    } finally {
      setCropSaving(false)
    }
  }

  const runSoilCheck = async () => {
    setSoilChecking(true)
    setSoilError('')
    setSoilResult(null)
    try {
      const res = await fetch('/api/soil-check', { method: 'POST' })
      const json = await res.json()
      if (json.error) setSoilError(json.error)
      else setSoilResult(json)
    } catch {
      setSoilError('Something went wrong.')
    } finally {
      setSoilChecking(false)
    }
  }

  const getStatus = () => {
    if (!data) return 'good'
    const moisture = data.sensor.soil_moisture
    if (moisture < 30) return 'poor'
    if (moisture <= 60) return 'good'
    return 'moderate'
  }

  return (
    <div className="flex-1 overflow-auto">
      {/* Page Header */}
      <div className="sticky top-0 z-40 border-b border-border bg-card/50 backdrop-blur supports-[backdrop-filter]:bg-background/50 px-8 py-6 shadow-elevation-1">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-foreground flex items-center gap-3">
              <Activity className="w-8 h-8 text-primary" />
              Field Analytics
            </h1>
            <p className="text-lg text-muted-foreground mt-2 font-medium">
              Real-time soil and crop monitoring with AI insights
            </p>
          </div>
          <div className="flex items-center gap-3">
            <StatusBadge status={getStatus()} />
            <Badge className="bg-success/10 text-success border-success/20 px-4 py-2">
              <span className="w-2 h-2 bg-success rounded-full mr-2" />
              {loading ? 'Loading...' : 'Live Monitoring'}
            </Badge>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 space-y-6">

        {/* Top row — AI banner + Crop info */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* AI Recommendation Banner */}
          {data && (
            <div className="lg:col-span-2 rounded-xl border border-border bg-card p-5 flex flex-col justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                  AI Recommendation
                </p>
                <p className="text-base font-medium text-foreground">
                  {data.recommendation.irrigationMessage}
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  {data.recommendation.fertilizerMessage}
                </p>
              </div>
              <div className="flex gap-2 flex-wrap">
                <Badge className="bg-primary/10 text-primary border-primary/20">
                  {data.recommendation.soilCondition}
                </Badge>
                <Badge className="bg-secondary/10 text-secondary-foreground border-secondary/20">
                  {data.recommendation.fertilizerType}
                </Badge>
              </div>
            </div>
          )}

          {/* Crop Info Card */}
          <Card className="p-5 border border-border flex flex-col justify-between">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-foreground">Current Crop</h3>
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setShowSoilCheck(!showSoilCheck)
                    setSoilResult(null)
                    setSoilError('')
                  }}
                  className="text-xs text-green-600 hover:underline"
                >
                  {showSoilCheck ? 'Hide Soil Check' : 'Check Soil'}
                </button>
                <button
                  onClick={() => setCropEdit(!cropEdit)}
                  className="text-xs text-primary hover:underline"
                >
                  {cropEdit ? 'Cancel' : 'Edit'}
                </button>
              </div>
            </div>

            {!cropEdit ? (
              <div className="flex gap-6 mt-2">
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Crop</p>
                  <p className="text-2xl font-bold text-foreground">
                    {crop?.crop_name ?? '...'}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground mb-1">Growth Day</p>
                  <p className="text-2xl font-bold text-foreground">
                    Day {crop?.crop_day ?? '...'}
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-3 mt-2">
                <div className="space-y-1">
                  <label className="text-xs font-medium text-foreground">Crop Name</label>
                  <select
                    value={cropForm.crop_name}
                    onChange={(e) => setCropForm({ ...cropForm, crop_name: e.target.value })}
                    className="w-full border border-border rounded-lg px-3 py-2 text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    <option value="Wheat">Wheat</option>
                    <option value="Rice">Rice</option>
                    <option value="Maize">Maize</option>
                    <option value="Sugarcane">Sugarcane</option>
                    <option value="Cotton">Cotton</option>
                    <option value="Soybean">Soybean</option>
                    <option value="Potato">Potato</option>
                    <option value="Tomato">Tomato</option>
                    <option value="Onion">Onion</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-foreground">Growth Day</label>
                  <input
                    type="number"
                    min="0"
                    max="365"
                    value={cropForm.crop_day}
                    onChange={(e) => setCropForm({ ...cropForm, crop_day: e.target.value })}
                    className="w-full border border-border rounded-lg px-3 py-2 text-sm bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>
                <button
                  onClick={saveCrop}
                  disabled={cropSaving}
                  className="w-full bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium hover:bg-primary/90 disabled:opacity-50 transition-colors"
                >
                  {cropSaving ? 'Saving...' : 'Save'}
                </button>
              </div>
            )}
          </Card>
        </div>

        {/* Soil Check Panel */}
        {showSoilCheck && (
          <Card className="p-6 border border-border space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-semibold text-foreground">
                  Pre-Planting Soil Check
                </h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Uses your latest ESP32 sensor readings to analyse soil and recommend crops
                </p>
              </div>
              {!soilResult ? (
                <button
                  onClick={runSoilCheck}
                  disabled={soilChecking}
                  className="bg-primary text-primary-foreground px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-primary/90 disabled:opacity-50 transition-colors flex-shrink-0"
                >
                  {soilChecking ? 'Analysing...' : 'Analyse Now'}
                </button>
              ) : (
                <button
                  onClick={() => setSoilResult(null)}
                  className="border border-border px-4 py-2 rounded-lg text-sm text-foreground hover:bg-muted transition-colors flex-shrink-0"
                >
                  Re-analyse
                </button>
              )}
            </div>

            {/* Sensor values being used */}
            {soilResult?.sensor && (
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 bg-muted/50 rounded-lg text-center">
                  <p className="text-xs text-muted-foreground mb-1">Moisture</p>
                  <p className="text-lg font-bold text-primary">{soilResult.sensor.moisture}%</p>
                </div>
                <div className="p-3 bg-muted/50 rounded-lg text-center">
                  <p className="text-xs text-muted-foreground mb-1">Temperature</p>
                  <p className="text-lg font-bold text-primary">{soilResult.sensor.temperature}°C</p>
                </div>
                <div className="p-3 bg-muted/50 rounded-lg text-center">
                  <p className="text-xs text-muted-foreground mb-1">Humidity</p>
                  <p className="text-lg font-bold text-primary">{soilResult.sensor.humidity}%</p>
                </div>
              </div>
            )}

            {soilError && (
              <p className="text-sm text-red-500">{soilError}</p>
            )}

            {/* Results */}
            {soilResult?.result && (
              <div className="space-y-4 pt-2 border-t border-border">

                {/* Health Score */}
                <div className={`p-4 rounded-xl border ${
                  soilResult.result.health_score >= 75
                    ? 'bg-green-50 border-green-200 dark:bg-green-950/20'
                    : soilResult.result.health_score >= 50
                    ? 'bg-yellow-50 border-yellow-200 dark:bg-yellow-950/20'
                    : 'bg-red-50 border-red-200 dark:bg-red-950/20'
                }`}>
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-semibold text-foreground">Soil Health Score</p>
                    <p className={`text-3xl font-bold ${
                      soilResult.result.health_score >= 75 ? 'text-green-600'
                      : soilResult.result.health_score >= 50 ? 'text-yellow-600'
                      : 'text-red-600'
                    }`}>
                      {soilResult.result.health_score}/100
                    </p>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    {soilResult.result.overall_health}
                  </p>
                </div>

                {/* Issues */}
                {soilResult.result.issues?.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-sm font-semibold text-foreground">Issues Detected</p>
                    <div className="flex flex-wrap gap-2">
                      {soilResult.result.issues.map((issue: string, i: number) => (
                        <Badge key={i} variant="destructive" className="text-xs">
                          {issue}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}

                {/* Crop Recommendations */}
                <div className="space-y-2">
                  <p className="text-sm font-semibold text-foreground">Best Crops to Plant</p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {soilResult.result.crop_recommendations?.map((rec: any, i: number) => (
                      <div key={i} className="p-3 bg-muted/50 rounded-lg border border-border space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <span>{i === 0 ? '🥇' : i === 1 ? '🥈' : '🥉'}</span>
                            <p className="text-sm font-bold text-foreground">{rec.crop}</p>
                          </div>
                          <Badge className={`text-xs ${
                            rec.suitability === 'Excellent' ? 'bg-green-100 text-green-800'
                            : rec.suitability === 'Good' ? 'bg-blue-100 text-blue-800'
                            : 'bg-yellow-100 text-yellow-800'
                          }`}>
                            {rec.suitability}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground">{rec.reason}</p>
                        <Badge className={`text-xs ${
                          rec.yield === 'High' ? 'bg-green-100 text-green-800'
                          : rec.yield === 'Medium' ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-red-100 text-red-800'
                        }`}>
                          {rec.yield} yield
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Soil Improvements */}
                {soilResult.result.soil_improvements?.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-sm font-semibold text-foreground">Improvements Needed</p>
                    <ul className="space-y-1">
                      {soilResult.result.soil_improvements.map((imp: string, i: number) => (
                        <li key={i} className="text-sm text-muted-foreground flex gap-2">
                          <span className="text-primary font-bold flex-shrink-0">{i + 1}.</span>
                          {imp}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Fertilizer before planting */}
                {soilResult.result.fertilizer_before_planting && (
                  <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
                    <p className="text-sm font-semibold text-foreground mb-1">
                      Fertilizer Before Planting
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {soilResult.result.fertilizer_before_planting}
                    </p>
                  </div>
                )}

              </div>
            )}
          </Card>
        )}

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          <MetricCard
            label="Soil Moisture"
            value={loading ? '...' : data?.sensor.soil_moisture ?? 0}
            unit="%"
            icon={Droplets}
            status={
              !data ? 'optimal'
              : data.sensor.soil_moisture < 30 ? 'critical'
              : data.sensor.soil_moisture <= 60 ? 'optimal'
              : 'warning'
            }
          />
          <MetricCard
            label="Temperature"
            value={loading ? '...' : data?.sensor.temperature ?? 0}
            unit="°C"
            icon={Activity}
            status="optimal"
          />
          <MetricCard
            label="Humidity"
            value={loading ? '...' : data?.sensor.humidity ?? 0}
            unit="%"
            icon={Droplets}
            status="optimal"
          />
        </div>

        {/* Advanced Analytics */}
        <AnalyticsDashboard />

      </div>
    </div>
  )
}