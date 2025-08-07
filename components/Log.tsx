import { useState, useEffect } from 'react'

export default function Log({logData}: any) {
  return (
    <div>
      <h4>LOG DATA **</h4>
      <p>Departure City: {logData.departureCity}</p>
      <p>Destination City: {logData.destinationCity}</p>
    </div>
  )
}