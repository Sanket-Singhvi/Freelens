import { NextResponse } from "next/server";
import { getJobs } from "@/lib/data";

export async function GET() {
  const data = await getJobs();

  return NextResponse.json({
    success: true,
    count: data.length,
    data,
  });
}
