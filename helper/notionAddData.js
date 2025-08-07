import { Client } from "@notionhq/client";

const notion = new Client({
  // auth: process.env.NOTION_TOKEN,
  auth: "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"
});

// type RouteDetail = {
//   operator: string;
//   busClass: string;
//   departureCity: string;
//   departureStop: string;
//   departureTime: string;
//   destinationCity: string;
//   destinationStop: string;
//   destinationTime: string;
//   price: string;
// };

// type BusData = {
//   data: RouteDetail[];
// };

export async function notionAddData(data) {
  const routeData = data.data;
  for (const item of routeData) {

    const slugRaw = item.operator + "|" + item.bussClass + "|" + item.departureCity + "|" + item.departureStop + "|" + item.departureTime + "|" + item.destinationCity + "|" + item.destinationStop + "|" + item.destinationTime;
    const slug = slugRaw.toLocaleLowerCase().replaceAll(/[^a-zA-Z0-9]/g, "_");
    // console.log(JSON.stringify(item, null, 2));
    console.log("PUSH NEW DATA: ", slug);

    const response = await notion.pages.create({
      parent: {
        // database_id: process.env.NOTION_DATABASE_ID_DUPE,
        database_id: "245ae2ac151180a7a5d8ce0f6d49365f"
      },
      properties: {
        "default-slug": {
          type: "title",
          title: [
            {
              text: {
                content: slug,
              },
            },
          ]
        },
        "operator": {
          type: "select",
          select: {
            name: item.operator,
          },
        },
        "bus-class": {
          select: {
            name: item.bussClass,
          },
        },
        "departure-city": {
          select: {
            name: item.departureCity,
          },
        },
        "departure-stop": {
          select: {
            name: item.departureStop? item.departureStop : "N/A",
          },
        },
        "departure-time": {
          rich_text: [
            {
              text: {
                content: item.departureTime? item.departureTime : "N/A",
              },
            },
          ],
        },
        "destination-city": {
          select: {
            name: item.destinationCity? item.destinationCity : "N/A",
          },
        },
        "destination-stop": {
          select: {
            name: item.destinationStop? item.destinationStop : "N/A",
          },
        },
        "destination-time": {
          rich_text: [
            {
              text: {
                content: item.destinationTime? item.destinationTime : "N/A",
              },
            },
          ],
        },
        "price": {
          rich_text: [
            {
              text: {
                content: item.price? item.price : "N/A",
              },
            },
          ],
        },
      },
    })

    console.log(response);
  }
}