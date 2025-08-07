'use client'
import { useState, useEffect } from 'react'
import Loading from './loading'
import { useRouter, useSearchParams } from 'next/navigation'
// BUS LIST COMPONENT
import BusList from '../components/BusList'
// SEARCH CONTEXT
import { SearchProvider } from '@/context/SearchContext'
import Search from '../components/SearchBusRoute'
// SEARCH RESULT
import SearchResult from '../components/SearchResultBusRoute'

export default function Page() {
  const [data, setData] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  // TESTING

  useEffect(() => {
    fetch('/api/bus-routes')
      .then(res => res.json())
      .then(data => setData(data))
      .finally(() => setIsLoading(false))
  }, [])
  
  return (
    <div>
      <h1>Calo Digital</h1>
      <br/>
      <SearchProvider>
        <Search/>
      </SearchProvider>
      <hr />
      <div>
        <SearchResult/>
      </div>
      {/* {isLoading ? <Loading /> : <BusList busData={data} />} */}
    </div>
  )
}
