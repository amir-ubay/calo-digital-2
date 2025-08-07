'use client'

type BusDataType = {
    id: string,
    properties: {
      departure_stop: string,
      departure_city: string,
      destination_time: string,
      destination_stop: string,
      departure_time: string,
      destination_city: string,
      operator: string,
      bus_class: string,
    }
  }

export default function BusList({busData}: {busData: Array<BusDataType>}) {
  return (
    <div id="bus-list-container">
      {busData.length > 0 ? <TableTemplate busData={busData} /> : "No Data"}
    </div>
  )
}

function TableTemplate({busData} : {busData: Array<BusDataType>}) {
  return (
    <table>
        <thead>
          <tr>
            <td>Number</td>
            <td>Operator</td>
            <td>Bus Class</td>
            <td>Departure Time</td>
            <td>Departure City</td>
            <td>Departure Stop</td>
            <td>Arrival Time</td>
            <td>Destination City</td>
            <td>Destination Stop</td>
          </tr>
        </thead>
        <tbody>
            { busData.map((route : any, index) => (
            <tr key={route.id}>
              <td>{index+1}</td>
              <td>{route.properties.operator}</td>
              <td>{route.properties.bus_class}</td>
              <td>{route.properties.departure_time}</td>
              <td>{route.properties.departure_city}</td>
              <td>{route.properties.departure_stop}</td>
              <td>{route.properties.destination_time}</td>
              <td>{route.properties.destination_city}</td>
              <td>{route.properties.destination_stop}</td>
            </tr>
          ))}
        </tbody>
      </table>
  )
}