// Netlify Function placeholder for the future scraping pipeline.
// This is intentionally a stub — no scraping is performed yet.
//
// Future plan:
//  - Accept { query, source } in the request body
//  - Dispatch to a scraping worker (e.g., Playwright on Netlify Background Functions)
//  - Normalize and return Listing[] matching /types/index.d.ts

exports.handler = async (event) => {
  try {
    const params = event.queryStringParameters || {}
    const query = params.q || ''

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ok: true,
        status: 'placeholder',
        message: 'Scraping not implemented yet. Wire this function to your scraping engine.',
        query,
        listings: [],
      }),
    }
  } catch (err) {
    return {
      statusCode: 500,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ok: false, error: err && err.message ? err.message : 'Unknown error' }),
    }
  }
}
