'use client'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { DollarSign, Home, TrendingUp, Activity } from 'lucide-react'

const KPIS = [
  { key: 'median', label: 'Median price', icon: DollarSign, hint: 'per month' },
  { key: 'count', label: 'Listings', icon: Home, hint: 'in dataset' },
  { key: 'average', label: 'Average price', icon: TrendingUp, hint: 'mean of all' },
  { key: 'volatility', label: 'Volatility', icon: Activity, hint: 'std deviation' },
]

export default function SummaryCards({ loading = false, data = null }) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {KPIS.map((k) => {
        const value = data?.[k.key]
        return (
          <Card key={k.key}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xs font-medium text-muted-foreground">{k.label}</CardTitle>
              <k.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              {loading ? (
                <Skeleton className="h-7 w-24" />
              ) : (
                <div className="text-2xl font-semibold tracking-tight">
                  {value !== undefined && value !== null?(k.key === 'median' || k.key === 'average'? `RM ${value}`: value):(<span className="text-muted-foreground">—</span>)}
                </div>
              )}
              <p className="mt-1 text-xs text-muted-foreground">{k.hint}</p>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}
