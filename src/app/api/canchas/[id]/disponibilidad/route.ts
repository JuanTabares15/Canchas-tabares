import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { horasDisponibles, inicioDelDia, finDelDia } from "@/lib/reservas";

type Params = { params: Promise<{ id: string }> };

export async function GET(req: Request, { params }: Params) {
  const { id } = await params;
  const fecha = new URL(req.url).searchParams.get("fecha");

  if (!fecha || !/^\d{4}-\d{2}-\d{2}$/.test(fecha)) {
    return NextResponse.json({ error: "Fecha inválida (YYYY-MM-DD)" }, { status: 400 });
  }

  const cancha = await prisma.cancha.findUnique({ where: { id } });
  if (!cancha) return NextResponse.json({ error: "Cancha no encontrada" }, { status: 404 });

  const reservas = await prisma.reserva.findMany({
    where: {
      canchaId: id,
      fecha: { gte: inicioDelDia(fecha), lte: finDelDia(fecha) },
      estado: { not: "cancelada" },
    },
    select: { horaInicio: true, horaFin: true },
  });

  return NextResponse.json({
    fecha,
    horasDisponibles: horasDisponibles(reservas),
    reservas,
  });
}
