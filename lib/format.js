// Lightweight formatters used across the dashboard.

export const formatCurrency = (value, currency = 'USD') => {
  if (value == null || Number.isNaN(value)) return '—'
  try {
    return new Intl.NumberFormat(undefined, { style: 'currency', currency, maximumFractionDigits: 0 }).format(value)
  } catch {
    return `$${Number(value).toLocaleString()}`
  }
}

export const formatNumber = (value) => {
  if (value == null || Number.isNaN(value)) return '—'
  return new Intl.NumberFormat().format(value)
}
