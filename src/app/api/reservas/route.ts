import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  calcularTotal,
  finDelDia,
  finValido,
  inicioDelDia,
} from "@/lib/reservas";

export async function GET() {
  const reservas = await prisma.reserva.findMany({
    include: { cancha: { select: { nombre: true, ubicacion: true } } },
    orderBy: { fecha: "desc" },
    take: 50,
  });
  return NextResponse.json(reservas);
}

export async function POST(req: Request) {
  const body = await req.json();
  const { canchaId, nombre, email, telefono, fecha, horaInicio, horaFin } = body;

  if (!canchaId || !nombre || !email || !telefono || !fecha || horaInicio == null || horaFin == null) {
    return NextResponse.json({ error: "Faltan campos obligatorios" }, { status: 400 });
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(fecha)) {
    return NextResponse.json({ error: "Fecha inválida" }, { status: 400 });
  }

  const hi = Number(horaInicio);
  const hf = Number(horaFin);

  if (!finValido(hi, hf)) {
    return NextResponse.json({ error: "Horario inválido (8:00–22:00, 1–4 h)" }, { status: 400 });
  }

  const cancha = await prisma.cancha.findUnique({ where: { id: canchaId } });
  if (!cancha || !cancha.activa) {
    return NextResponse.json({ error: "Cancha no disponible" }, { status: 404 });
  }

  const conflicto = await prisma.reserva.findFirst({
    where: {
      canchaId,
      fecha: { gte: inicioDelDia(fecha), lte: finDelDia(fecha) },
      estado: { not: "cancelada" },
      horaInicio: { lt: hf },
      horaFin: { gt: hi },
    },
  });

  if (conflicto) {
    return NextResponse.json({ error: "Ese horario ya está reservado" }, { status: 409 });
  }

  const reserva = await prisma.reserva.create({
    data: {
      canchaId,
      nombre: String(nombre).trim(),
      email: String(email).trim(),
      telefono: String(telefono).trim(),
      fecha: inicioDelDia(fecha),
      horaInicio: hi,
      horaFin: hf,
      total: calcularTotal(cancha.precioHora, hi, hf),
    },
    include: { cancha: true },
  });

  return NextResponse.json(reserva, { status: 201 });
}
