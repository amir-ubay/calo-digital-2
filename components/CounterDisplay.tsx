'use client'
import { useCounter } from '../context/CounterContext'

export default function CounterDisplay() {
  const {count} = useCounter()
  return <h1>Current Count: {count}</h1>
}