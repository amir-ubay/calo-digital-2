import { Client } from '@notionhq/client'

const notion = new Client({
  auth: process.env.NOTION_TOKEN,
})

export async function getDataMaster() {
  const response = await notion.databases.query({
    database_id: process.env.NOTION_DATABASE_ID as string,
  })
  return {
    props: {
      response,
    },
  }
}

export async function getPageDetails() {
  const dataMasterTable = await getDataMaster()

  const response = await notion.pages.retrieve({
    page_id: "23eae2ac-1511-8004-b708-dddff120e5c4"
  })
  return {
    props: {
      response,
    },
  }
}
