// Shared TypeScript types for Property Price Intelligence Dashboard

export type Currency = 'USD' | 'EUR' | 'GBP' | string

export interface Listing {
  id: string
  title: string
  location: string
  beds: number
  baths: number
  price: number
  currency?: Currency
  url?: string
  source?: string
  scrapedAt?: string // ISO timestamp
}

export interface PriceSummary {
  count: number | null
  median: number | null
  avg: number | null
  min?: number | null
  max?: number | null
  p25?: number | null
  p75?: number | null
  volatility?: number | null
}

export interface ListingsResponse {
  query: string
  status: 'placeholder' | 'ok' | 'error'
  message?: string
  summary: PriceSummary
  listings: Listing[]
}

export interface ExportRequest {
  format: 'csv' | 'json'
  query?: string
}
