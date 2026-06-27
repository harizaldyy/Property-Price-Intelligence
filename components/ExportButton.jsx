'use client'

import { Button } from '@/components/ui/button'
import { Download } from 'lucide-react'

export default function ExportButton({ disabled = false, data = null, onClick }) {
  // const handleExport = () => {
  //   // Skeleton: export not implemented yet.
  //   toast.message('Export coming soon', {
  //     description: 'CSV/JSON export will be available once data is available.',
  //   })
  // }

  return (
    <Button variant="default" size="sm" onClick={onClick} disabled={disabled}>
      <Download className="mr-1.5 h-4 w-4" />
      Export
    </Button>
  )
}
