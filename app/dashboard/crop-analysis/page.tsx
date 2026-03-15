'use client'

import React, { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Upload, CheckCircle, AlertTriangle, Loader2 } from 'lucide-react'
import Image from 'next/image'

interface AnalysisResult {
  deficiency: string
  confidence: number
  severity: string
  symptoms: string
  recommendation: string
  fertilizer: string
  urgency: string
}

const severityColor = (severity: string) => {
  if (severity === 'Severe') return 'bg-red-100 text-red-800 border-red-200'
  if (severity === 'Moderate') return 'bg-yellow-100 text-yellow-800 border-yellow-200'
  if (severity === 'Mild') return 'bg-blue-100 text-blue-800 border-blue-200'
  return 'bg-green-100 text-green-800 border-green-200'
}

const urgencyColor = (urgency: string) => {
  if (urgency === 'Immediate') return 'destructive'
  if (urgency === 'Within 3-5 days') return 'secondary'
  return 'secondary'
}

export default function CropAnalysis() {
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [result, setResult] = useState<AnalysisResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      setFile(selectedFile)
      const reader = new FileReader()
      reader.onloadend = () => setPreview(reader.result as string)
      reader.readAsDataURL(selectedFile)
      setResult(null)
      setError('')
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    const droppedFile = e.dataTransfer.files?.[0]
    if (droppedFile && droppedFile.type.startsWith('image/')) {
      setFile(droppedFile)
      const reader = new FileReader()
      reader.onloadend = () => setPreview(reader.result as string)
      reader.readAsDataURL(droppedFile)
      setResult(null)
      setError('')
    }
  }

  const handleAnalyze = async () => {
    if (!file) return
    setLoading(true)
    setError('')
    setResult(null)

    try {
      const formData = new FormData()
      formData.append('image', file)

      const res = await fetch('/api/crop-analysis', {
        method: 'POST',
        body: formData,
      })

      const data = await res.json()

      if (!res.ok || data.error) {
        setError(data.error ?? 'Analysis failed.')
      } else {
        setResult(data.result)
      }
    } catch {
      setError('Something went wrong. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleClear = () => {
    setFile(null)
    setPreview(null)
    setResult(null)
    setError('')
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="border-b border-border bg-background p-6">
        <h1 className="text-3xl font-bold text-foreground">Crop Analysis</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Upload a crop image — AI will detect deficiencies and recommend treatment
        </p>
      </div>

      <div className="flex-1 overflow-auto p-6">
        <div className="max-w-2xl space-y-6">

          {/* Upload Card */}
          <Card className="p-8 border-2 border-dashed border-border">
            <input
              type="file"
              id="file-input"
              className="hidden"
              onChange={handleFileChange}
              accept="image/*"
            />

            {!preview ? (
              <label
                htmlFor="file-input"
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                className="flex flex-col items-center justify-center cursor-pointer py-8"
              >
                <Upload className="w-12 h-12 text-primary mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  Upload Crop Image
                </h3>
                <p className="text-center text-muted-foreground mb-4">
                  Drag and drop your image here, or click to browse
                </p>
                <Button
                  variant="outline"
                  type="button"
                  onClick={() => document.getElementById('file-input')?.click()}
                >
                  Browse Files
                </Button>
              </label>
            ) : (
              <div className="space-y-4">
                <div className="relative w-full h-64 bg-muted rounded-lg overflow-hidden">
                  <Image
                    src={preview}
                    alt="Crop preview"
                    fill
                    className="object-contain"
                  />
                </div>
                <div className="flex gap-2">
                  <Button
                    onClick={handleAnalyze}
                    disabled={loading}
                    className="flex-1 gap-2"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Analysing with AI...
                      </>
                    ) : (
                      'Analyse Crop'
                    )}
                  </Button>
                  <Button variant="outline" onClick={handleClear}>
                    Clear
                  </Button>
                </div>
              </div>
            )}
          </Card>

          {/* Error */}
          {error && (
            <Card className="p-4 border-red-200 bg-red-50">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-red-600" />
                <p className="text-sm text-red-700">{error}</p>
              </div>
            </Card>
          )}

          {/* Results */}
          {result && (
            <Card className="p-6 border border-border space-y-5">

              {/* Title */}
              <div className="flex items-center gap-2 pb-4 border-b border-border">
                <CheckCircle className="w-6 h-6 text-green-600" />
                <h3 className="text-lg font-semibold text-foreground">
                  Analysis Complete
                </h3>
              </div>

              {/* Main result grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-muted/50 rounded-lg">
                  <p className="text-xs text-muted-foreground mb-1">Detected</p>
                  <p className="text-lg font-bold text-foreground">{result.deficiency}</p>
                </div>
                <div className="p-4 bg-muted/50 rounded-lg">
                  <p className="text-xs text-muted-foreground mb-1">Confidence</p>
                  <p className="text-lg font-bold text-foreground">{result.confidence}%</p>
                </div>
              </div>

              {/* Severity + Urgency badges */}
              <div className="flex gap-2 flex-wrap">
                <Badge className={severityColor(result.severity)}>
                  Severity: {result.severity}
                </Badge>
                <Badge variant={urgencyColor(result.urgency)}>
                  {result.urgency}
                </Badge>
                {result.fertilizer !== 'None' && (
                  <Badge className="bg-primary/10 text-primary border-primary/20">
                    {result.fertilizer}
                  </Badge>
                )}
              </div>

              {/* Symptoms */}
              <div className="p-4 bg-muted/50 rounded-lg">
                <p className="text-sm font-semibold text-foreground mb-1">Symptoms Detected</p>
                <p className="text-sm text-muted-foreground">{result.symptoms}</p>
              </div>

              {/* Recommendation */}
              <div className="p-4 bg-primary/5 border border-primary/20 rounded-lg">
                <p className="text-sm font-semibold text-foreground mb-1">Recommended Action</p>
                <p className="text-sm text-muted-foreground">{result.recommendation}</p>
              </div>

            </Card>
          )}

        </div>
      </div>
    </div>
  )
}