// Thin client wrapper for the placeholder API.
// Ready for future scraping integration.

export async function fetchListings(query) {
    const keyword = (query || '') .toLowerCase() .trim()
      let source = 'mont-kiara'
      
      if(keyword.includes('bangsar')){source='bangsar'}
      else if(keyword.includes('petaling')||keyword.includes('jaya')){source='petaling-jaya'}
      else if(keyword.includes('kuala')||keyword.includes('lumpur')){source='kuala-lumpur'}


    // const res = await fetch(`/data/${source}.json`,{
    //   cache:'no-store'
    // })
      const url=`/data/${source}.json`
      const res= await fetch(url,{
        cache:'no-store'
      }
      // console.log('STATUS:',res.status)
)


    if (!res.ok) {
      throw new Error (
        'Failed to load listings'
      )
    }

    const data = await res.json()
    const listings = data.content || []

    console.log('Dataset:',source)
    console.log('Loaded:',listings.length)

    return {
      query,
      total: listings.
      length,
      listings}
}

export async function exportListings(format = 'csv', query = '') {
  const res = await fetch('/api/export', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ format, query }),
  })
  return res.json()
}
