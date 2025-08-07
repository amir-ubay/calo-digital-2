import { NextResponse } from 'next/server';
import { Client } from '@notionhq/client';
import mapBusListData from '@/helper/mapBusListData';

const notion = new Client({
  auth: process.env.NOTION_TOKEN
})

export async function POST(req: Request, res: Response) {
  const parameter = await req.json();
  const departureCity = parameter.departureCity;
  const destinationCity = parameter.destinationCity;

  try {
    // GET Data from route database
      const notionRouteList = await notion.databases.query({
        database_id: process.env.NOTION_DATABASE_ID as string,
        filter: {
          and: [
            {
              property: "departure-city",
              select: {
                equals: departureCity as string
              }
            },
            {
              property: "destination-city",
              select: {
                equals: destinationCity as string
              }
            }
          ]
      }
    })
  // MAPPING raw data from notion to frontend
  const routeList = notionRouteList.results.map((route : any) => mapBusListData(route))

  return NextResponse.json(routeList)
  } catch (error) {
    if (error instanceof Error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
  }
}

export async function GET(req: Request, res: Response) {
  try {
      // GET Data from route database
  const notionRouteList = await notion.databases.query({
    database_id: process.env.NOTION_DATABASE_ID as string
  })

  // MAPPING raw data from notion to frontend
  const routeList = await notionRouteList.results.map((route : any) => mapBusListData(route))

  // return NextResponse.json(notionRouteList)
  return NextResponse.json(routeList)
  } catch (error) {
    if (error instanceof Error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
  }
}