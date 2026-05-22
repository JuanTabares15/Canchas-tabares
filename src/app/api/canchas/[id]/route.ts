import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

type Params = { params: Promise<{ id: string }> };

export async function GET(_req: Request, { params }: Params) {
  const { id } = await params;
  const cancha = await prisma.cancha.findUnique({ where: { id } });
  if (!cancha) return NextResponse.json({ error: "Cancha no encontrada" }, { status: 404 });
  return NextResponse.json(cancha);
}
