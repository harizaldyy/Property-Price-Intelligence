'use client'

import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Building2,
  TrendingUp,
  BarChart3,
  Sparkles,
  ArrowRight,
  MapPin,
  ShieldCheck,
  Search as SearchIcon,
} from 'lucide-react'
import Search from '@/components/Search'

export default function LandingPage() {
  const router = useRouter()

  return (
    <main className="relative min-h-screen overflow-hidden">
      {/* Background gradient */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute top-1/3 -right-32 h-96 w-96 rounded-full bg-chart-2/20 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0.02),transparent_60%)]" />
      </div>

      {/* Nav */}
      <header className="container flex items-center justify-between py-6">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Building2 className="h-5 w-5" />
          </div>
          <span className="text-lg font-semibold tracking-tight">Property Price Intelligence</span>
        </div>
        <nav className="hidden gap-6 text-sm text-muted-foreground md:flex">
          <a href="#features" className="hover:text-foreground">Features</a>
          <a href="#how" className="hover:text-foreground">How it works</a>
          <a href="/dashboard" className="hover:text-foreground">Dashboard</a>
        </nav>
        <Button variant="outline" size="sm" onClick={() => router.push('/dashboard')}>
          Open dashboard <ArrowRight className="ml-1 h-4 w-4" />
        </Button>
      </header>

      {/* Hero */}
      <section className="container flex flex-col items-center pb-16 pt-12 text-center md:pt-20">
        <Badge variant="secondary" className="mb-5 gap-1 rounded-full px-3 py-1">
          <Sparkles className="h-3.5 w-3.5" />
          Made by • Ahmad harizaldy
        </Badge>
        <h1 className="max-w-3xl text-4xl font-bold leading-tight tracking-tight sm:text-5xl md:text-6xl">
          Property Price{' '}
          <span className="bg-gradient-to-r from-primary to-chart-2 bg-clip-text text-transparent">
            Intelligence
          </span>{' '}
          Dashboard
        </h1>
        <p className="mt-5 max-w-2xl text-balance text-base text-muted-foreground md:text-lg">
          Analyze public rental listing prices from SPEEDHOME — paste a listing URL or search by area.
        </p>

        {/* Search */}
        <div className="mt-8 w-full max-w-2xl text-left">
          <Search autoFocus />
          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <span>Try:</span>
            {['Mont Kiara', 'Bangsar', 'Kuala Lumpur', 'Petaling Jaya'].map((s) => (
              <a
                key={s}
                href={`/dashboard?source=${/^https?:\/\//.test(s) ? 'url' : 'area'}&q=${encodeURIComponent(s)}`}
                className="rounded-full border bg-card px-2.5 py-1 hover:bg-accent"
              >
                {s}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="container grid gap-4 pb-16 md:grid-cols-3">
        {[
          { icon: TrendingUp, title: 'Price trends', desc: 'See median, P25/P75 and outliers at a glance across neighborhoods.' },
          { icon: BarChart3, title: 'Smart summaries', desc: 'Compact KPI cards summarize the market in seconds.' },
          { icon: ShieldCheck, title: 'Public data only', desc: 'Reads only public SPEEDHOME listing pages — clean and transparent.' },
        ].map((f) => (
          <Card key={f.title} className="border-border/60 bg-card/70 backdrop-blur">
            <CardContent className="flex flex-col gap-3 p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary/10 text-primary">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="text-base font-semibold">{f.title}</h3>
              <p className="text-sm text-muted-foreground">{f.desc}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      {/* How it works */}
      <section id="how" className="container pb-24">
        <div className="rounded-2xl border bg-card p-8 md:p-10">
          <div className="flex flex-col items-start gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">How it works</h2>
              <p className="mt-1 text-sm text-muted-foreground">A 3-step skeleton ready for future scraping integration.</p>
            </div>
            <Button variant="ghost" onClick={() => router.push('/dashboard')}>
              Skip to dashboard <ArrowRight className="ml-1.5 h-4 w-4" />
            </Button>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[
              { step: '01', title: 'Search or paste URL', desc: 'Enter an area / apartment, or paste a SPEEDHOME listing URL.', icon: MapPin },
              { step: '02', title: 'Fetch listings', desc: 'Public SPEEDHOME pages will be parsed (coming soon).', icon: SearchIcon },
              { step: '03', title: 'Analyze & export', desc: 'Get summary KPIs and download a clean dataset.', icon: BarChart3 },
            ].map((s) => (
              <div key={s.step} className="rounded-xl border bg-background p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-muted-foreground">{s.step}</span>
                  <s.icon className="h-4 w-4 text-muted-foreground" />
                </div>
                <h3 className="mt-2 font-medium">{s.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t">
        <div className="container flex flex-col items-center justify-between gap-3 py-6 text-xs text-muted-foreground md:flex-row">
          <span>© {new Date().getFullYear()} PriceIQ — Skeleton MVP</span>
          <span>Next.js 15 · Tailwind · shadcn/ui · Netlify</span>
        </div>
      </footer>
    </main>
  )
}
