export default function mapBusListData(data: any) {
  return {
      id : data.id,
      properties : {
        "departure_stop" : data.properties["departure-stop"].select.name,
        "departure_city" : data.properties["departure-city"].select.name,
        "destination_time" : data.properties["destination-time"]["rich_text"][0].text.content,
        "destination_stop" : data.properties["destination-stop"].select.name,
        "departure_time": data.properties["departure-time"]["rich_text"][0].text.content,
        "destination_city" : data.properties["destination-city"].select.name,
        "operator" : data.properties["operator"].select.name,
        "bus_class" : data.properties["bus-class"].select.name
      }
    }
}