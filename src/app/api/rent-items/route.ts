import { NextResponse } from "next/server";
import { getRentItems } from "@/lib/data";

export async function GET() {
  const data = await getRentItems();

  return NextResponse.json({
    success: true,
    count: data.length,
    data,
  });
}
