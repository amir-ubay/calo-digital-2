import { NextResponse } from 'next/server';
import { Client } from '@notionhq/client';

const notion = new Client({
  auth: process.env.NOTION_TOKEN
})

export async function GET() {
  const response: any = await notion.databases.retrieve({
    database_id: process.env.NOTION_DATABASE_ID as string,
  })

  const cityList = response.properties["destination-city"].select.options.map((city:any) => city.name) 

  return NextResponse.json(cityList)
}