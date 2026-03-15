'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { AlertTriangle } from 'lucide-react'

const recommendationsData = {
  rice: [
    {
      nutrient: 'Nitrogen (N)',
      current: '42 mg/kg',
      required: '60 mg/kg',
      fertilizer: 'Urea (46% N)',
      dosage: '50 kg/hectare',
      critical: true,
    },
    {
      nutrient: 'Phosphorus (P)',
      current: '28 mg/kg',
      required: '25 mg/kg',
      fertilizer: 'Single Super Phosphate (16% P)',
      dosage: '25 kg/hectare',
      critical: false,
    },
    {
      nutrient: 'Potassium (K)',
      current: '180 mg/kg',
      required: '150 mg/kg',
      fertilizer: 'Muriate of Potash (60% K)',
      dosage: '10 kg/hectare',
      critical: false,
    },
    {
      nutrient: 'Zinc (Zn)',
      current: '0.8 mg/kg',
      required: '1.5 mg/kg',
      fertilizer: 'Zinc Sulphate (21% Zn)',
      dosage: '5 kg/hectare',
      critical: true,
    },
  ],
  wheat: [
    {
      nutrient: 'Nitrogen (N)',
      current: '38 mg/kg',
      required: '40 mg/kg',
      fertilizer: 'Diammonium Phosphate (18% N)',
      dosage: '40 kg/hectare',
      critical: false,
    },
    {
      nutrient: 'Phosphorus (P)',
      current: '15 mg/kg',
      required: '20 mg/kg',
      fertilizer: 'Single Super Phosphate (16% P)',
      dosage: '35 kg/hectare',
      critical: true,
    },
    {
      nutrient: 'Potassium (K)',
      current: '160 mg/kg',
      required: '140 mg/kg',
      fertilizer: 'Muriate of Potash (60% K)',
      dosage: '8 kg/hectare',
      critical: false,
    },
  ],
  maize: [
    {
      nutrient: 'Nitrogen (N)',
      current: '45 mg/kg',
      required: '80 mg/kg',
      fertilizer: 'Urea (46% N)',
      dosage: '75 kg/hectare',
      critical: true,
    },
    {
      nutrient: 'Phosphorus (P)',
      current: '22 mg/kg',
      required: '30 mg/kg',
      fertilizer: 'Single Super Phosphate (16% P)',
      dosage: '45 kg/hectare',
      critical: true,
    },
    {
      nutrient: 'Potassium (K)',
      current: '175 mg/kg',
      required: '160 mg/kg',
      fertilizer: 'Muriate of Potash (60% K)',
      dosage: '12 kg/hectare',
      critical: false,
    },
  ],
}

type CropType = 'rice' | 'wheat' | 'maize'

export default function Recommendations() {
  const [selectedCrop, setSelectedCrop] = useState<CropType>('rice')

  const data = recommendationsData[selectedCrop]
  const criticalCount = data.filter((r) => r.critical).length

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="border-b border-border bg-white p-6">
        <h1 className="text-3xl font-bold text-foreground">
          Nutrient Recommendations
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Fertilizer recommendations based on soil analysis
        </p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-6">
        <div className="max-w-6xl space-y-6">
          {/* Crop Selection */}
          <div className="flex gap-4 items-end">
            <div className="w-48">
              <label className="text-sm font-medium text-foreground block mb-2">
                Select Crop
              </label>
              <Select value={selectedCrop} onValueChange={(value) => setSelectedCrop(value as CropType)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="rice">Rice</SelectItem>
                  <SelectItem value="wheat">Wheat</SelectItem>
                  <SelectItem value="maize">Maize</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Critical Alert */}
          {criticalCount > 0 && (
            <Alert className="border-amber-200 bg-amber-50">
              <AlertTriangle className="h-4 w-4 text-amber-600" />
              <AlertDescription className="text-amber-800">
                <strong>{criticalCount} critical nutrient deficiency(ies) detected.</strong> Immediate action recommended.
              </AlertDescription>
            </Alert>
          )}

          {/* Recommendations Table */}
          <Card className="overflow-hidden">
            <Table>
              <TableHeader className="bg-muted">
                <TableRow>
                  <TableHead className="font-semibold">Nutrient</TableHead>
                  <TableHead className="font-semibold">Current Level</TableHead>
                  <TableHead className="font-semibold">Required Level</TableHead>
                  <TableHead className="font-semibold">Recommended Fertilizer</TableHead>
                  <TableHead className="font-semibold">Dosage</TableHead>
                  <TableHead className="font-semibold text-center">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data.map((row) => (
                  <TableRow
                    key={row.nutrient}
                    className={row.critical ? 'bg-red-50' : undefined}
                  >
                    <TableCell className="font-medium">{row.nutrient}</TableCell>
                    <TableCell>{row.current}</TableCell>
                    <TableCell>{row.required}</TableCell>
                    <TableCell>{row.fertilizer}</TableCell>
                    <TableCell className="font-medium">{row.dosage}</TableCell>
                    <TableCell className="text-center">
                      <Badge
                        variant={row.critical ? 'destructive' : 'secondary'}
                      >
                        {row.critical ? 'Critical' : 'Adequate'}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>

          {/* Guidelines */}
          <Card className="p-6 border-l-4 border-l-primary bg-primary/5">
            <h3 className="font-semibold text-foreground mb-4">
              Application Guidelines
            </h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex gap-3">
                <span className="text-primary font-bold">1.</span>
                <span>
                  Apply critical deficiency fertilizers within 3-5 days
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold">2.</span>
                <span>
                  Ensure soil moisture is 60-70% before application
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold">3.</span>
                <span>
                  Water the field 2 days after fertilizer application
                </span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold">4.</span>
                <span>
                  Retest soil after 2 weeks to monitor nutrient levels
                </span>
              </li>
            </ul>
          </Card>
        </div>
      </div>
    </div>
  )
}
