// export async function POST(request) {
//   const body = await request.json();
//   return NextResponse.json({ message: `Hello ${body.name}!` });
// }

import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({message: 'TEST GET api middleware get data'})
}
