import { NextResponse } from "next/server";
import prisma from "@/lib/prisma"; // your prisma client

export async function GET() {
  const teams = await prisma.team.findMany({
    include: { products: true },
  });
  return NextResponse.json(teams);
}
