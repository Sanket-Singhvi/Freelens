import { NextResponse } from "next/server";
import { getStudioProducts } from "@/lib/data";

export async function GET() {
  const data = await getStudioProducts();

  return NextResponse.json({
    success: true,
    count: data.length,
    data,
  });
}
