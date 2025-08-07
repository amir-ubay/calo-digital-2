'use client'
import { useState, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import BusList from './BusList';

export default function SearchResult() {
  const searchParams = useSearchParams();
  const departureCity = searchParams.get('departureCity')
  const destinationCity = searchParams.get('destinationCity')

  const [searchResult, setSearchResult] = useState([])

  useEffect(() => {
    if (departureCity && destinationCity) {
      fetch('/api/bus-routes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          departureCity: departureCity,
          destinationCity: destinationCity
        })
      })
      .then(response => response.json())
      .then(data => setSearchResult(data))
      .catch(error => console.error('Error:', error));
    }
  }, [departureCity, destinationCity])

  return (
      <div>
        <h4>Hasil Pencarian</h4>
        <p>Kota Keberangkatan: {departureCity}</p>
        <p>Kota Tujuan: {destinationCity}</p>
        <BusList busData={searchResult} />
      </div>
  )
}