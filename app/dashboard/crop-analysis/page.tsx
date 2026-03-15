'use client'

import React from "react"

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Upload, CheckCircle, AlertTriangle } from 'lucide-react'
import Image from 'next/image'

export default function CropAnalysis() {
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [analyzed, setAnalyzed] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]
    if (selectedFile) {
      setFile(selectedFile)
      const reader = new FileReader()
      reader.onloadend = () => {
        setPreview(reader.result as string)
      }
      reader.readAsDataURL(selectedFile)
      setAnalyzed(false)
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
      reader.onloadend = () => {
        setPreview(reader.result as string)
      }
      reader.readAsDataURL(droppedFile)
      setAnalyzed(false)
    }
  }

  const handleAnalyze = async () => {
    setLoading(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))
    setAnalyzed(true)
    setLoading(false)
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="border-b border-border bg-white p-6">
        <h1 className="text-3xl font-bold text-foreground">
          Crop Analysis
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Upload an image to detect crop deficiencies
        </p>
      </div>

      {/* Content */}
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
                    src={preview || "/placeholder.svg"}
                    alt="Crop preview"
                    fill
                    className="object-contain"
                  />
                </div>
                <div className="flex gap-2">
                  <Button
                    onClick={handleAnalyze}
                    disabled={loading}
                    className="flex-1"
                  >
                    {loading ? 'Analyzing...' : 'Analyze Crop'}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setFile(null)
                      setPreview(null)
                      setAnalyzed(false)
                    }}
                  >
                    Clear
                  </Button>
                </div>
              </div>
            )}
          </Card>

          {/* Results */}
          {analyzed && (
            <Card className="p-6 border-2 border-green-200 bg-green-50">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                  <h3 className="text-lg font-semibold text-green-900">
                    Analysis Complete
                  </h3>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-white rounded-lg border border-green-200">
                    <p className="text-sm text-muted-foreground mb-2">
                      Detected Deficiency
                    </p>
                    <p className="text-xl font-bold text-foreground">
                      Nitrogen Deficiency
                    </p>
                  </div>

                  <div className="p-4 bg-white rounded-lg border border-green-200">
                    <p className="text-sm text-muted-foreground mb-2">
                      Confidence
                    </p>
                    <p className="text-xl font-bold text-foreground">
                      87%
                    </p>
                  </div>
                </div>

                <div className="p-4 bg-white rounded-lg border border-green-200">
                  <p className="text-sm font-semibold text-foreground mb-2">
                    Recommended Action
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Apply urea fertilizer at 50 kg/hectare. Water the field 2 days after application for better nutrient absorption. Check soil pH levels before treatment.
                  </p>
                </div>

                <Badge variant="secondary" className="w-fit">
                  Nitrogen Fertilizer Recommended
                </Badge>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
