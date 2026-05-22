import Link from "next/link";
import { formatoPrecio } from "@/lib/format";

type Cancha = {
  id: string;
  nombre: string;
  ubicacion: string;
  descripcion: string;
  precioHora: number;
  capacidad: number;
  superficie: string;
};

export function CanchaCard({ cancha }: { cancha: Cancha }) {
  return (
    <article className="rounded-xl border border-green-200 bg-white p-5 shadow-sm transition hover:shadow-md">
      <div className="mb-3 flex h-32 items-center justify-center rounded-lg bg-gradient-to-br from-green-600 to-green-800 text-4xl text-white">
        ⚽
      </div>
      <h2 className="text-lg font-bold text-green-900">{cancha.nombre}</h2>
      <p className="mt-1 text-sm text-green-600">{cancha.ubicacion}</p>
      <p className="mt-2 line-clamp-2 text-sm text-gray-600">{cancha.descripcion}</p>
      <dl className="mt-4 grid grid-cols-2 gap-2 text-sm">
        <div>
          <dt className="text-green-600">Precio / hora</dt>
          <dd className="font-semibold">{formatoPrecio(cancha.precioHora)}</dd>
        </div>
        <div>
          <dt className="text-green-600">Capacidad</dt>
          <dd className="font-semibold">{cancha.capacidad} jugadores</dd>
        </div>
        <div className="col-span-2">
          <dt className="text-green-600">Superficie</dt>
          <dd className="font-semibold">{cancha.superficie}</dd>
        </div>
      </dl>
      <Link
        href={`/canchas/${cancha.id}/reservar`}
        className="mt-4 block w-full rounded-lg bg-green-600 py-2.5 text-center font-medium text-white hover:bg-green-700"
      >
        Reservar horario
      </Link>
    </article>
  );
}
