'use client'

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
import { format } from 'date-fns'

const soilDataHistory = [
  {
    timestamp: new Date('2025-02-05T14:30:00'),
    moisture: 65,
    ph: 6.8,
    nitrogen: 42,
    phosphorus: 28,
    potassium: 180,
    organic_matter: 3.2,
    ec: 0.85,
  },
  {
    timestamp: new Date('2025-02-05T10:15:00'),
    moisture: 62,
    ph: 6.9,
    nitrogen: 41,
    phosphorus: 27,
    potassium: 178,
    organic_matter: 3.2,
    ec: 0.83,
  },
  {
    timestamp: new Date('2025-02-04T14:45:00'),
    moisture: 58,
    ph: 6.7,
    nitrogen: 40,
    phosphorus: 26,
    potassium: 175,
    organic_matter: 3.1,
    ec: 0.82,
  },
  {
    timestamp: new Date('2025-02-04T10:20:00'),
    moisture: 55,
    ph: 6.8,
    nitrogen: 39,
    phosphorus: 25,
    potassium: 172,
    organic_matter: 3.1,
    ec: 0.80,
  },
  {
    timestamp: new Date('2025-02-03T15:00:00'),
    moisture: 52,
    ph: 6.9,
    nitrogen: 38,
    phosphorus: 24,
    potassium: 170,
    organic_matter: 3.0,
    ec: 0.79,
  },
]

const getStatusBadge = (value: number, min: number, max: number) => {
  if (value < min || value > max) {
    return <Badge variant="destructive">Out of Range</Badge>
  }
  return <Badge variant="secondary">Normal</Badge>
}

export default function SoilData() {
  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="border-b border-border bg-white p-6">
        <h1 className="text-3xl font-bold text-foreground">
          Soil Data Log
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Historical soil measurements and sensor readings
        </p>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto p-6">
        <div className="max-w-full space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="p-6">
              <p className="text-sm font-medium text-muted-foreground mb-2">
                Latest Moisture Reading
              </p>
              <p className="text-3xl font-bold text-foreground">
                65%
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                Optimal range: 55-75%
              </p>
            </Card>

            <Card className="p-6">
              <p className="text-sm font-medium text-muted-foreground mb-2">
                Latest pH Level
              </p>
              <p className="text-3xl font-bold text-foreground">
                6.8
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                Optimal range: 6.5-7.5
              </p>
            </Card>

            <Card className="p-6">
              <p className="text-sm font-medium text-muted-foreground mb-2">
                Electrical Conductivity
              </p>
              <p className="text-3xl font-bold text-foreground">
                0.85
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                Optimal range: 0.5-2.0 dS/m
              </p>
            </Card>
          </div>

          {/* Data Table */}
          <Card className="overflow-hidden">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader className="bg-muted">
                  <TableRow>
                    <TableHead className="font-semibold">Timestamp</TableHead>
                    <TableHead className="font-semibold text-center">
                      Moisture
                    </TableHead>
                    <TableHead className="font-semibold text-center">
                      pH
                    </TableHead>
                    <TableHead className="font-semibold text-center">
                      Nitrogen
                    </TableHead>
                    <TableHead className="font-semibold text-center">
                      Phosphorus
                    </TableHead>
                    <TableHead className="font-semibold text-center">
                      Potassium
                    </TableHead>
                    <TableHead className="font-semibold text-center">
                      Organic Matter
                    </TableHead>
                    <TableHead className="font-semibold text-center">
                      EC
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {soilDataHistory.map((row, idx) => (
                    <TableRow key={idx}>
                      <TableCell className="font-medium">
                        {format(row.timestamp, 'MMM dd, yyyy HH:mm')}
                      </TableCell>
                      <TableCell className="text-center">
                        <span className="font-medium">{row.moisture}%</span>
                      </TableCell>
                      <TableCell className="text-center">
                        <span className="font-medium">{row.ph}</span>
                      </TableCell>
                      <TableCell className="text-center">
                        <span className="font-medium">{row.nitrogen}</span>
                      </TableCell>
                      <TableCell className="text-center">
                        <span className="font-medium">{row.phosphorus}</span>
                      </TableCell>
                      <TableCell className="text-center">
                        <span className="font-medium">{row.potassium}</span>
                      </TableCell>
                      <TableCell className="text-center">
                        <span className="font-medium">{row.organic_matter}%</span>
                      </TableCell>
                      <TableCell className="text-center">
                        <span className="font-medium">{row.ec}</span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </Card>

          {/* Legend */}
          <Card className="p-6 bg-muted/50">
            <h3 className="font-semibold text-foreground mb-4">
              Parameter Reference
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <p className="font-medium text-foreground mb-1">
                  Moisture (%)
                </p>
                <p className="text-muted-foreground">
                  Soil water content. Optimal: 55-75%
                </p>
              </div>
              <div>
                <p className="font-medium text-foreground mb-1">
                  pH Level
                </p>
                <p className="text-muted-foreground">
                  Soil acidity/alkalinity. Optimal: 6.5-7.5
                </p>
              </div>
              <div>
                <p className="font-medium text-foreground mb-1">
                  Nitrogen (mg/kg)
                </p>
                <p className="text-muted-foreground">
                  Plant nutrient. Critical for growth
                </p>
              </div>
              <div>
                <p className="font-medium text-foreground mb-1">
                  EC (dS/m)
                </p>
                <p className="text-muted-foreground">
                  Electrical conductivity, salt content
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
