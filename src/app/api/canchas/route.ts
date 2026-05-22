import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const canchas = await prisma.cancha.findMany({
    where: { activa: true },
    orderBy: { precioHora: "asc" },
  });
  return NextResponse.json(canchas);
}
