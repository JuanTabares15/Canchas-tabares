import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { FormReserva } from "@/components/FormReserva";
import { formatoPrecio } from "@/lib/format";

type Props = { params: Promise<{ id: string }> };

export default async function ReservarPage({ params }: Props) {
  const { id } = await params;
  const cancha = await prisma.cancha.findUnique({ where: { id } });
  if (!cancha || !cancha.activa) notFound();

  return (
    <div>
      <Link href="/" className="text-sm text-green-700 hover:underline">
        ← Volver a canchas
      </Link>
      <h1 className="mt-4 text-2xl font-bold text-green-900">Reservar: {cancha.nombre}</h1>
      <p className="text-green-600">{cancha.ubicacion}</p>
      <p className="mt-1 text-sm">
        Desde {formatoPrecio(cancha.precioHora)} / hora · {cancha.superficie}
      </p>
      <div className="mt-8 max-w-lg">
        <FormReserva
          canchaId={cancha.id}
          nombreCancha={cancha.nombre}
          precioHora={cancha.precioHora}
        />
      </div>
    </div>
  );
}
