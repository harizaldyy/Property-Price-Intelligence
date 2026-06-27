import './globals.css'
import { Toaster } from '@/components/ui/sonner'

export const metadata = {
  title: 'Property Price Intelligence',
  description: 'Analyze public rental listing prices with confidence',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen bg-background text-foreground antialiased">
        {children}
        <Toaster richColors position="top-right" />
      </body>
    </html>
  )
}
