import { prisma } from "@/lib/prisma";
import { CanchaCard } from "@/components/CanchaCard";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const canchas = await prisma.cancha.findMany({
    where: { activa: true },
    orderBy: { precioHora: "asc" },
  });

  return (
    <div>
      <section className="mb-10 rounded-2xl bg-gradient-to-r from-green-700 to-green-900 px-6 py-10 text-white">
        <h1 className="text-3xl font-bold">Alquila tu cancha sintética</h1>
        <p className="mt-2 max-w-xl text-green-100">
          Reserva en línea, consulta disponibilidad en tiempo real y confirma tu
          partido en minutos. Horario: 8:00 a 22:00.
        </p>
      </section>

      <h2 className="mb-4 text-xl font-semibold text-green-900">Canchas disponibles</h2>
      <div className="grid gap-6 sm:grid-cols-2">
        {canchas.map((c) => (
          <CanchaCard key={c.id} cancha={c} />
        ))}
      </div>
    </div>
  );
}
