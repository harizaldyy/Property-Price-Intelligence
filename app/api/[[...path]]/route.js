import { NextResponse } from 'next/server'

const json = (data, init = {}) => NextResponse.json(data, init)

async function handler(request, { params }) {
  const resolved = (await params) || {}
  const segments = resolved.path || []
  const route = '/' + segments.join('/')
  const url = new URL(request.url)

  try {
    // Health
    if (route === '/' || route === '/health') {
      return json({ ok: true, service: 'priceiq-api', status: 'skeleton', time: new Date().toISOString() })
    }

    // Listings placeholder (no scraping yet)
    if (route === '/listings' && request.method === 'GET') {
      const q = url.searchParams.get('q') || ''
      return json({
        query: q,
        status: 'placeholder',
        message: 'Scraping not implemented yet. This endpoint returns an empty skeleton dataset.',
        summary: { median: null, avg: null, count: null, volatility: null },
        listings: [],
      })
    }

    // Export placeholder
    if (route === '/export' && request.method === 'POST') {
      return json({ ok: false, status: 'not_implemented', message: 'Export will be implemented later.' }, { status: 501 })
    }

    return json({ error: 'Not found', route }, { status: 404 })
  } catch (err) {
    return json({ error: err?.message || 'Internal error' }, { status: 500 })
  }
}

export const GET = handler
export const POST = handler
export const PUT = handler
export const DELETE = handler
export const PATCH = handler
