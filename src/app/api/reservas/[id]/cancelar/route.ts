import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

type Params = { params: Promise<{ id: string }> };

export async function PATCH(_req: Request, { params }: Params) {
  const { id } = await params;
  const reserva = await prisma.reserva.findUnique({ where: { id } });
  if (!reserva) return NextResponse.json({ error: "Reserva no encontrada" }, { status: 404 });
  if (reserva.estado === "cancelada") {
    return NextResponse.json({ error: "Ya estaba cancelada" }, { status: 400 });
  }

  const actualizada = await prisma.reserva.update({
    where: { id },
    data: { estado: "cancelada" },
    include: { cancha: true },
  });

  return NextResponse.json(actualizada);
}
