'use client'

import { Suspense, useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import {
  ArrowLeft,
  BarChart3,
  Building2,
  LineChart,
  AlertCircle,
  Link2,
  MapPin,
  Inbox,
  RefreshCw,
  Search as SearchIcon,
} from 'lucide-react'
import Search from '@/components/Search'
import SummaryCards from '@/components/SummaryCards'
import ListingTable from '@/components/ListingTable'
import ExportButton from '@/components/ExportButton'
import PriceChart from '@/components/PriceChart'
import { isSpeedhomeUrl } from '@/lib/inputMode'
// import { listings } from "@/lib/mockData";
import { exportListingsCsv} from "@/lib/exportCsv"
import { fetchListings } from "@/lib/api"

function DashboardInner() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const q = searchParams.get('q') || ''
  const source = searchParams.get('source') || ''

  // States: 'idle' | 'loading' | 'empty' | 'invalid' | 'error'
  const [state, setState] = useState('idle')
  const [errorMsg, setErrorMsg] = useState('')
  const [realListings, setRealListings] = useState([])
  const [summary, setSummary] = useState([])
  const [overview, setOverview] = useState(null)
  const [chart,setChart]=useState([])
  const [page,setPage]=useState(1)

  useEffect(() => 
    {async function load(){
      if(!q){setState('idle')
        return
      }

      if(source==='url'&&!isSpeedhomeUrl(q)){
        setState('invalid')
        return
      }

      try{setState('loading')
        const result = await fetchListings(q)
          setRealListings(result.listings)
          setPage(1)

        const summaryData = calculateSummary(result.listings)
          setSummary(summaryData)

        const overviewData = calculateOverview(result.listings)
          setOverview(overviewData)

        const chartData = calculateChart(result.listings)
          setChart(chartData)
        
        setState(result.listings.length?'empty': 'error')
      }

      catch(err){
        setErrorMsg(err.message)
        setState('error')
      }
    }
  
  load()
  },[q,source])

  function calculateSummary(data){
    const grouped={}
      data.forEach(item=>{
        const bedroom = Number(item.bedroom)
        const unit = bedroom===0? 'Studio': `${bedroom} BR`
        
        if(!grouped[unit]){
          grouped[unit]=[]
        }

        grouped[unit].push(item)
      })

    return Object.entries(grouped).map(
      ([unitType,rows])=>{
        const prices= rows.map(r=>Number(r.price)||0).filter(Boolean).sort((a,b)=>a-b)
        const sizes= rows.map(r=>Number(r.sqft)||0).filter(Boolean)
        const total= prices.reduce((a,b)=>a+b,0)
        const avg= Math.round(total/prices.length)
        let median=0
          if(prices.length%2===0){
            const middle=prices.length/2
            median=Math.round((prices[middle-1]+prices[middle])/2)
          }
          
          else{
            median=prices[Math.floor(prices.length/2)]
          }
        
        const freq= {}
          prices.forEach(
            (p)=>{freq[p]=(freq[p]||0)+1}
          )

        const maxFreq = Math.max(...Object.values(freq))
        const mode = maxFreq > 1? Number(Object.keys(freq).find(k=>freq[k]===maxFreq)): null
        const avgSize= sizes.length? Math.round(sizes.reduce((a,b)=>a+b,0)/sizes.length):0

        console.log({unitType, count: rows.length, prices, avg, median, mode, avgSize})
        
        return{
          unitType,
          totalUnits: rows.length,
          averagePrice: avg,
          medianPrice: median,
          modePrice: mode,
          fairPrice: Math.round((avg+median)/2),
          averageSize: avgSize
        }
      }
    )
  }

  function calculateOverview(data){    
    if(!data?.length){
      return {
        median:0,
        average:0,
        count:0,
        volatility:0
      }
    }

    const prices= data.map(r=>Number(r.price)||0)
    .filter(Boolean)
    .sort((a,b)=>a-b)
    
    const total= prices.reduce((a,b)=>a+b,0)
    const average= Math.round(total/prices.length)
    
    let median=0
      if(prices.length%2===0){
        const middle=prices.length/2
        median= Math.round((prices[middle-1]+prices[middle])/2)
      }
      
      else{
        median= prices[Math.floor(prices.length/2)]
      }

    const variance= prices.reduce((sum,p)=>sum+Math.pow(p-average,2),0)/prices.length
    const volatility= Math.round(Math.sqrt(variance))
    
    return{
      median,
      average,
      count: prices.length,
      volatility
    }
  }

  function calculateChart(data){
    const grouped={}
      data.forEach(item=>{
        const price= Number(item.price)
        if(!price)
          return
        const bucket= Math.floor(price/500)*500
        const label= `RM ${bucket}-${bucket+499}`
        grouped[label]=(grouped[label]||0)+1
      })
    
    return Object.entries(grouped).map(([label,value])=>({
      label,
      value
    }))
  }

  const ITEMS_PER_PAGE = 10
  const totalPages = Math.ceil(realListings.length/ITEMS_PER_PAGE)
  const paginatedListings = realListings.slice((page-1)*ITEMS_PER_PAGE,page*ITEMS_PER_PAGE)

  const retry = () => {
    setState('loading')
    setTimeout(() => setState('empty'), 700)
  }

  return (
    <main className="min-h-screen bg-muted/30">
      {/* Top bar */}
      <header className="sticky top-0 z-30 border-b bg-background/90 backdrop-blur">
        <div className="container flex h-14 items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" onClick={() => router.push('/')} aria-label="Back">
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground">
                <Building2 className="h-4 w-4" />
              </div>
              <div className="leading-tight">
                <div className="text-sm font-semibold">Property Price Intelligence</div>
                <div className="text-xs text-muted-foreground">Dashboard</div>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={retry}
              disabled={!q || state === 'loading' || state === 'invalid'}
            >
              <RefreshCw className={`mr-1.5 h-4 w-4 ${state === 'loading' ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
            <ExportButton disabled={!realListings.length} onClick={() => exportListingsCsv(q,realListings,summary)}/>
          </div>
        </div>

        {/* Persistent search bar — always visible, editable inline */}
        <div className="border-t bg-background/60">
          <div className="container flex flex-col gap-3 py-3 md:flex-row md:items-start">
            {/* Selected source indicator */}
            <div className="flex shrink-0 items-center gap-2">
              <span className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Source
              </span>
              <div className="inline-flex items-center rounded-md border bg-card p-0.5 text-xs">
                <span
                  className={`flex items-center gap-1 rounded-sm px-2 py-1 transition-colors ${
                    source === 'url'
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground'
                  }`}
                >
                  <Link2 className="h-3 w-3" /> URL
                </span>
                <span
                  className={`flex items-center gap-1 rounded-sm px-2 py-1 transition-colors ${
                    source === 'area'
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground'
                  }`}
                >
                  <MapPin className="h-3 w-3" /> Area
                </span>
              </div>
            </div>
            {/* Editable search */}
            <div className="flex-1">
              <Search defaultValue={q} compact />
            </div>
          </div>
        </div>
      </header>

      <section className="container space-y-6 py-6">
        {/* Heading + searching-for banner */}
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div className="space-y-1">
            <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">Market overview</h1>
            {q ? (
              <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                <span>Searching for:</span>
                <span className="inline-flex items-center gap-1.5 rounded-md border bg-card px-2 py-1 font-medium text-foreground">
                  {source === 'url' ? <Link2 className="h-3.5 w-3.5" /> : <MapPin className="h-3.5 w-3.5" />}
                  <span className="max-w-[420px] truncate">{q}</span>
                </span>
                <Badge variant="outline" className="uppercase">
                  {source || 'unknown'}
                </Badge>
              </div>
            ) : (
              <div className="text-sm text-muted-foreground">Enter an area or paste a SPEEDHOME URL to begin.</div>
            )}
          </div>
          {/* <div className="flex items-center gap-2">
            <Badge variant="secondary">Skeleton</Badge>
            <Badge variant="outline">No scraping yet</Badge>
          </div> */}
        </div>

        {/* === STATES === */}

        {/* IDLE: no query */}
        {state === 'idle' && (
          <Card>
            <CardContent className="flex flex-col items-center justify-center gap-3 py-16 text-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                <SearchIcon className="h-5 w-5 text-muted-foreground" />
              </div>
              <h3 className="text-base font-semibold">Start by searching</h3>
              <p className="max-w-md text-sm text-muted-foreground">
                Paste a SPEEDHOME URL or type an area / apartment name above. We’ll show a placeholder analysis here.
              </p>
              <Button variant="outline" size="sm" onClick={() => router.push('/')}>
                Back to landing
              </Button>
            </CardContent>
          </Card>
        )}

        {/* INVALID URL */}
        {state === 'invalid' && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Invalid URL</AlertTitle>
            <AlertDescription>
              <div>
                Only SPEEDHOME URLs are supported. Please use a URL from{' '}
                <span className="font-mono">
                  https://speedhome.com/
                </span>

                <div className="mt-3">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => router.push('/')}
                  >
                    Try another search
                  </Button>
                </div>

              </div>
            </AlertDescription>
          </Alert>
        )}

        {/* ERROR */}
        {state === 'error' && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Something went wrong</AlertTitle>
            <AlertDescription>
              {errorMsg || 'An unexpected error occurred.'}
              <div className="mt-3">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={retry}
                >
                  Retry
                </Button>

              </div>
            </AlertDescription>
          </Alert>
        )}

        {/* LOADING + EMPTY — keep KPIs / chart / table placeholders visible */}
        {(state === 'loading' || state === 'empty') && (
          <>
            <SummaryCards loading={state==='loading'} data={overview}/>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Price distribution</CardTitle>
                <LineChart className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                {state==='loading'?
                <Skeleton className="h-64 w-full"/> : <PriceChart data={chart}/>
                }
              </CardContent>
            </Card>

            {state === 'empty' ? (
              <div>
                <Card>
                  <CardHeader>
                    <CardTitle>
                      Price Summary
                    </CardTitle>
                  </CardHeader>
                
                  <CardContent>
                    <div className="w-full overflow-x-auto">
                      <table className="min-w-[900px] w-full text-sm">                     
                        <thead>
                          <tr className="border-b">
                            <th className="text-center p-2 md:p-3">Unit</th>
                            <th className="text-center p-2 md:p-3">Total</th>
                            <th className="text-center p-2 md:p-3">Avg</th>
                            <th className="text-center p-2 md:p-3">Median</th>
                            <th className="text-center p-2 md:p-3">Mode</th>
                            <th className="text-center p-2 md:p-3">Fair</th>
                            <th className="text-center p-2 md:p-3">Size</th>
                          </tr>
                        </thead>
                      
                        <tbody>
                        {summary.map((row)=>(
                          <tr key={row.unitType} className="border-b">
                            <td className="text-center p-2 md:p-3">{row.unitType}</td>
                            <td className="text-center p-2 md:p-3">{row.totalUnits}</td>
                            <td className="text-center p-2 md:p-3">RM {row.averagePrice}</td>
                            <td className="text-center p-2 md:p-3">RM {row.medianPrice}</td>
                            <td className="text-center p-2 md:p-3">RM {row.modePrice? ` ${row.modePrice}`: '—'}</td>
                            <td className="text-center p-2 md:p-3">RM {row.fairPrice}</td>
                            <td className="text-center p-2 md:p-3">{row.averageSize} sqft</td>
                          </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>

                {/* LISTINGS */}
                <Card>
                  <CardHeader>
                    <CardTitle>
                      Unit Listings
                    </CardTitle>
                  </CardHeader>
                
                  <CardContent>
                    <div className="w-full overflow-x-auto">
                      <table className="min-w-[1200px] w-full text-sm">
                        <thead>
                          <tr className="border-b">
                            <th className="text-center p-2 md:p-3">Name</th>
                            <th className="text-center p-2 md:p-3">Address</th>
                            <th className="text-center p-2 md:p-3">Bedroom</th>
                            <th className="text-center p-2 md:p-3">Monthly</th>
                            <th className="text-center p-2 md:p-3">Yearly</th>
                            <th className="text-center p-2 md:p-3">Size</th>
                            <th className="text-center p-2 md:p-3">Furniture</th>
                            <th className="text-center p-2 md:p-3">Rental</th>
                            <th className="text-center p-2 md:p-3">Link</th>
                          </tr>
                        </thead>
                    
                        <tbody>
                          {paginatedListings.map((item,index)=>(
                            <tr key={index} className="border-b">
                              <td className="text-center p-2 md:p-3">{item.name}</td>
                              <td className="text-center p-2 md:p-3">{item.address}</td>
                              <td className="text-center p-2 md:p-3">{item.bedroom}</td>
                              <td className="text-center p-2 md:p-3">RM {item.price}</td>
                              <td className="text-center p-2 md:p-3">RM {item.price * 12}</td>
                              <td className="text-center p-2 md:p-3">{item.sqft}</td>
                              <td className="text-center p-2 md:p-3">{item.furnishType}</td>
                              <td className="text-center p-2 md:p-3">
                                <div className="flex justify-center whitespace-nowrap">
                                  {item.minRentalDuration? `${item.minRentalDuration} + Months`: 'Monthly'}
                                </div>
                              </td>
                              <td className="text-center p-2 md:p-3">
                                <a href={item.url} target="_blank" className="underline"> Open</a>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      <div className="mt-4 flex items-center justify-between">
                        <div className="text-sm text-muted-foreground">
                          Showing{' '}
                          {realListings.length? ((page-1)*ITEMS_PER_PAGE)+1:0}
                          —
                          {Math.min(page*ITEMS_PER_PAGE,realListings.length)}
                          {' '}of{' '}
                          {realListings.length}
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm" disabled={page===1} onClick={()=> setPage(page-1)}>Prev</Button>
                          <span className="px-2 py-1 text-sm">{page}/{totalPages}</span>
                          <Button variant="outline" size="sm" disabled={page===totalPages}onClick={()=>setPage(page+1)}>Next</Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ) : (
              <ListingTable loading data={null} />
            )}
          </>
        )}
      </section>
    </main>
  )
}

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="container py-10">
          <Skeleton className="h-10 w-64" />
        </div>
      }
    >
      <DashboardInner />
    </Suspense>
  )
}
