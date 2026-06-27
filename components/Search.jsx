'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Search as SearchIcon, Link2, MapPin, AlertCircle, Sparkles } from 'lucide-react'
import { detectMode, isSpeedhomeUrl } from '@/lib/inputMode'
import { searchAreas } from '@/lib/mockAreas'

/**
 * Search Input Experience
 * - Auto-detects URL vs Keyword
 * - URLs must be from speedhome.com (else validation error)
 * - Area / apartment keywords show MOCK autocomplete suggestions
 * - CTA "Analyze" routes to:
 *      /dashboard?source=url&q={input}      (when URL)
 *      /dashboard?source=area&q={input}     (when keyword)
 */
export default function Search({
  defaultValue = '',
  compact = false,
  autoFocus = false,
  onSubmit,
}) {
  const router = useRouter()
  const [value, setValue] = useState(defaultValue)
  const [open, setOpen] = useState(false)
  const [highlight, setHighlight] = useState(-1)
  const [touched, setTouched] = useState(false)
  const containerRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    if (autoFocus) inputRef.current?.focus()
  }, [autoFocus])

  // Close dropdown on outside click
  useEffect(() => {
    const onDocClick = (e) => {
      if (!containerRef.current?.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onDocClick)
    return () => document.removeEventListener('mousedown', onDocClick)
  }, [])

  const detection = useMemo(() => detectMode(value), [value])
  const suggestions = useMemo(
    () => (detection.mode === 'area' ? searchAreas(value, 8) : []),
    [value, detection.mode]
  )

  const isInvalidUrl = detection.mode === 'url' && !detection.valid
  const showError = touched && isInvalidUrl
  const canSubmit = value.trim().length > 0 && !isInvalidUrl

  const go = (raw) => {
    const v = (raw ?? value).trim()
    if (!v) return
    setTouched(true)
    const det = detectMode(v)
    if (det.mode === 'url' && !det.valid) {
      // Block submit — keep input mounted, show error
      return
    }
    const source = det.mode === 'url' ? 'url' : 'area'
    const params = new URLSearchParams({ source, q: v })
    setOpen(false)
    if (onSubmit) onSubmit({ source, q: v })
    router.push(`/dashboard?${params.toString()}`)
  }

  const handleKeyDown = (e) => {
    if (!open || suggestions.length === 0) {
      if (e.key === 'Enter') {
        e.preventDefault()
        go()
      }
      return
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setHighlight((i) => Math.min(i + 1, suggestions.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setHighlight((i) => Math.max(i - 1, 0))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      if (highlight >= 0 && suggestions[highlight]) {
        const pick = suggestions[highlight]
        setValue(pick)
        go(pick)
      } else {
        go()
      }
    } else if (e.key === 'Escape') {
      setOpen(false)
    }
  }

  const onChange = (e) => {
    const v = e.target.value
    setValue(v)
    setTouched(false)
    setHighlight(-1)
    setOpen(true)
  }

  // Mode badge content
  const modeBadge = () => {
    if (!value.trim()) return null
    if (detection.mode === 'url') {
      return detection.valid ? (
        <Badge variant="secondary" className="gap-1">
          <Link2 className="h-3 w-3" /> SPEEDHOME URL
        </Badge>
      ) : (
        <Badge variant="destructive" className="gap-1">
          <AlertCircle className="h-3 w-3" /> Invalid URL
        </Badge>
      )
    }
    return (
      <Badge variant="secondary" className="gap-1">
        <MapPin className="h-3 w-3" /> Area / Apartment
      </Badge>
    )
  }

  return (
    <div ref={containerRef} className="relative w-full">
      <form
        onSubmit={(e) => {
          e.preventDefault()
          go()
        }}
        className="flex w-full flex-col gap-2 sm:flex-row"
      >
        <div className="relative flex-1">
          <SearchIcon className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            ref={inputRef}
            value={value}
            onChange={onChange}
            onFocus={() => setOpen(true)}
            onBlur={() => setTouched(true)}
            onKeyDown={handleKeyDown}
            placeholder="Paste a SPEEDHOME URL  •  or type an area / apartment (e.g. Mont Kiara)"
            aria-invalid={showError}
            aria-autocomplete="list"
            aria-expanded={open}
            className={`${compact ? 'h-10 pl-9' : 'h-12 pl-10 text-base'} ${
              showError ? 'border-destructive focus-visible:ring-destructive' : ''
            }`}
          />
          {value.trim() && (
            <div className="absolute right-2 top-1/2 -translate-y-1/2">{modeBadge()}</div>
          )}
        </div>
        <Button
          type="submit"
          size={compact ? 'default' : 'lg'}
          disabled={!canSubmit}
          className={compact ? 'h-10 px-5' : 'h-12 px-6'}
        >
          <Sparkles className="mr-1.5 h-4 w-4" />
          Analyze
        </Button>
      </form>

      {/* Helper / error line */}
      <div className="mt-2 min-h-[1.25rem] text-xs">
        {showError ? (
          <span className="flex items-center gap-1 text-destructive">
            <AlertCircle className="h-3 w-3" />
            Only SPEEDHOME URLs are accepted (e.g. https://speedhome.com/...)
          </span>
        ) : detection.mode === 'url' ? (
          <span className="text-muted-foreground">Detected SPEEDHOME listing URL.</span>
        ) : value.trim() ? (
          <span className="text-muted-foreground">
            Try : Mont Kiara, Bangsar, Kuala Lumpur, Petaling Jaya
          </span>
        ) : (
          <span className="text-muted-foreground">
            Paste a SPEEDHOME URL or type an area name (e.g. <em>Mont Kiara</em>).
          </span>
        )}
      </div>

      {/* Autocomplete dropdown */}
      {open && suggestions.length > 0 && detection.mode === 'area' && (
        <div
          role="listbox"
          className="absolute left-0 right-0 top-full z-40 mt-1 max-h-80 overflow-auto rounded-md border bg-popover p-1 shadow-lg"
        >
          {suggestions.map((s, i) => {
            const idx = s.toLowerCase().indexOf(value.trim().toLowerCase())
            const before = s.slice(0, idx)
            const match = idx >= 0 ? s.slice(idx, idx + value.trim().length) : ''
            const after = idx >= 0 ? s.slice(idx + value.trim().length) : s
            return (
              <button
                key={s}
                type="button"
                role="option"
                aria-selected={highlight === i}
                onMouseEnter={() => setHighlight(i)}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => {
                  setValue(s)
                  go(s)
                }}
                className={`flex w-full items-center gap-2 rounded-sm px-3 py-2 text-left text-sm transition-colors ${
                  highlight === i ? 'bg-accent text-accent-foreground' : 'hover:bg-accent/60'
                }`}
              >
                <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
                <span className="truncate">
                  {idx >= 0 ? (
                    <>
                      {before}
                      <span className="font-semibold text-foreground">{match}</span>
                      {after}
                    </>
                  ) : (
                    s
                  )}
                </span>
              </button>
            )
          })}
          <div className="mt-1 border-t px-3 py-2 text-[11px] leading-snug text-muted-foreground">
            Try : Mont Kiara, Bangsar, Kuala Lumpur, Petaling Jaya
          </div>
        </div>
      )}
    </div>
  )
}

export { isSpeedhomeUrl }
