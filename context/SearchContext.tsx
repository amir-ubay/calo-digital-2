'use client'

import { createContext, useContext, useState } from 'react'

type SearchContextType = {
  departureCity: string;
  departureStop: string;
  destinationCity: string;
  destinationStop: string;
  setDepartureCity: (city: string) => void;
  setDepartureStop: (stop: string) => void;
  setDestinationCity: (city: string) => void;
  setDestinationStop: (stop: string) => void;
}

const SearchContext = createContext<SearchContextType | undefined>(undefined)

export const useSearch = () => {
  const context = useContext(SearchContext)
  if(!context) {
    throw new Error('useCounter must be used within a CounterProvider')
  }
  return context
}

export const SearchProvider = ({ children }: any) => {
  const [departureCity, setDepartureCity] = useState('')
  const [departureStop, setDepartureStop] = useState('')
  const [destinationCity, setDestinationCity] = useState('')
  const [destinationStop, setDestinationStop] = useState('')

  return (
    <SearchContext.Provider value={{ departureCity, departureStop, destinationCity, destinationStop, setDepartureCity, setDepartureStop, setDestinationCity, setDestinationStop }}>
      {children}
    </SearchContext.Provider>
  )
}