// Input mode detection + SPEEDHOME URL validation

export const isLikelyUrl = (value) => {
  const v = (value || '').trim()
  if (!v) return false
  // Detect protocol or domain-like patterns
  return /^(https?:\/\/|www\.)/i.test(v) || /\.[a-z]{2,}(\/|$)/i.test(v)
}

export const isSpeedhomeUrl = (value) => {
  const v = (value || '').trim()
  if (!v) return false
  try {
    const withProto = /^https?:\/\//i.test(v) ? v : `https://${v}`
    const u = new URL(withProto)
    const host = u.hostname.toLowerCase().replace(/^www\./, '')
    return host === 'speedhome.com' || host.endsWith('.speedhome.com')
  } catch {
    return false
  }
}

export const detectMode = (value) => {
  const v = (value || '').trim()
  if (!v) return { mode: 'empty', valid: false }
  if (isLikelyUrl(v)) {
    return { mode: 'url', valid: isSpeedhomeUrl(v) }
  }
  return { mode: 'area', valid: true }
}
