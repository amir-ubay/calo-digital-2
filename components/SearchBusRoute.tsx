import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useSearch } from '@/context/SearchContext'
import Log from './Log'

export default function Search() {
  const [departCityList, setDepartCityList] = useState([])
  const [destCityList, setDestCityList] = useState([])
  const router = useRouter()
  // Counter Start
  const { departureCity, departureStop, destinationCity, destinationStop, setDepartureCity, setDepartureStop, setDestinationCity, setDestinationStop } = useSearch()

  useEffect(() => {
    fetch('/api/departure/departure-cities')
      .then(res => res.json())
      .then(data => setDepartCityList(data))
    
    fetch('/api/destination/destination-cities')
      .then(res => res.json())
      .then(data => setDestCityList(data))
  }, [])

  function handleSetDepartureCity(event: any) {
    setDepartureCity(event.target.value)
  }

  function handleSetDestinationCity(event: any) {
    setDestinationCity(event.target.value)
  }

  function handleSearch(event: any) {
    event.preventDefault()
    const params = new URLSearchParams({departureCity, destinationCity})
    router.push(`/?${params.toString()}`)
  }

  return (
    <div>
      {/* <Log logData={{departureCity, destinationCity}} /> */}
      <form>
        <select value={departureCity} onChange={handleSetDepartureCity}>
          <option value=" ">Pilih kota keberangkatan</option>
          {departCityList.map((city: any, index) => (
            destinationCity === city ? null : <option key={index} value={city}>{city}</option>
          ))}
        </select>
        <select value={destinationCity} onChange={handleSetDestinationCity}>
          <option value=" ">Pilih kota tujuan</option>
          {destCityList.map((city: any, index) => (
            departureCity === city ? null :
            <option key={index} value={city}>{city}</option>
          ))}
        </select>
        <button type="submit" onClick={handleSearch}>Cari</button>
      </form>
    </div>
  )
}