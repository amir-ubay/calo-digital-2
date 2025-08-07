'use client'

import { useCounter } from "@/context/CounterContext"

export default function CounterControl() {
  const {increment, decrement} = useCounter()

  return (
    <div>
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
    </div>
  )
}