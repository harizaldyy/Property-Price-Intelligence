export function exportListingsCsv(query, listings = [], summary = []) {
    let csv = ''
        csv += 'PRICE SUMMARY\n'
        csv +=[
            'Unit Type',
            'Total Units',
            'Average',
            'Median',
            'Mode',
            'Fair Price',
            'Avg Size'
        ].join(',')
        csv += '\n'
        
        summary.forEach(row=>{
            csv +=[
                row.unitType,
                row.totalUnits,
                row.averagePrice,
                row.medianPrice,
                row.modePrice ?? '-',
                row.fairPrice,
                row.averageSize
            ].join(',')
            csv += '\n'
        })

        csv += '\n\n'
        csv += 'LISTINGS\n'
        csv +=[
            'Title',
            'Area',
            'Bedroom',
            'Monthly',
            'Yearly',
            'Sqft',
            'Furniture',
            'Rental'
        ].join(',')
        csv += '\n'
        
        listings.forEach(item=>{
            csv +=[
                `"${item.name||''}"`,
                `"${item.address||''}"`,
                item.bedroom,
                item.price,(item.price||0)*12,
                item.sqft,
                item.furnishType,
                item.minRentalDuration
            ].join(',')
            csv += '\n'
        })
    
    const blob =new Blob([csv],{type:'text/csv;charset=utf-8'})
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url 
    link.download = `SPEEDHOME_${query||'export'}.csv`
    document.body.appendChild(link)
    link.click()
    link.remove()
    window.URL.revokeObjectURL(url)
}