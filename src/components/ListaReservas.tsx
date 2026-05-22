"use client";

import { useEffect, useState } from "react";
import { formatearHora } from "@/lib/reservas";
import { formatoFecha, formatoPrecio } from "@/lib/format";

type Reserva = {
  id: string;
  nombre: string;
  fecha: string;
  horaInicio: number;
  horaFin: number;
  total: number;
  estado: string;
  cancha: { nombre: string; ubicacion: string };
};

export function ListaReservas({ destacarId }: { destacarId?: string }) {
  const [reservas, setReservas] = useState<Reserva[]>([]);
  const [cargando, setCargando] = useState(true);

  async function cargar() {
    const res = await fetch("/api/reservas");
    const data = await res.json();
    setReservas(data);
    setCargando(false);
  }

  useEffect(() => {
    cargar();
  }, []);

  async function cancelar(id: string) {
    if (!confirm("¿Cancelar esta reserva?")) return;
    await fetch(`/api/reservas/${id}/cancelar`, { method: "PATCH" });
    cargar();
  }

  if (cargando) return <p className="text-green-700">Cargando reservas…</p>;
  if (reservas.length === 0) {
    return (
      <p className="rounded-lg border border-green-200 bg-white p-6 text-center text-green-700">
        Aún no hay reservas. ¡Reserva tu primera cancha!
      </p>
    );
  }

  return (
    <ul className="space-y-4">
      {reservas.map((r) => (
        <li
          key={r.id}
          className={`rounded-xl border bg-white p-5 ${
            r.id === destacarId ? "border-green-500 ring-2 ring-green-300" : "border-green-200"
          }`}
        >
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h3 className="font-bold text-green-900">{r.cancha.nombre}</h3>
              <p className="text-sm text-green-600">{r.cancha.ubicacion}</p>
              <p className="mt-2 text-sm">
                {formatoFecha(r.fecha)} · {formatearHora(r.horaInicio)} –{" "}
                {formatearHora(r.horaFin)}
              </p>
              <p className="text-sm text-gray-600">Cliente: {r.nombre}</p>
            </div>
            <div className="text-right">
              <p className="font-semibold">{formatoPrecio(r.total)}</p>
              <span
                className={`mt-1 inline-block rounded-full px-2 py-0.5 text-xs font-medium ${
                  r.estado === "confirmada"
                    ? "bg-green-100 text-green-800"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                {r.estado}
              </span>
            </div>
          </div>
          {r.estado === "confirmada" && (
            <button
              type="button"
              onClick={() => cancelar(r.id)}
              className="mt-3 text-sm text-red-600 hover:underline"
            >
              Cancelar reserva
            </button>
          )}
        </li>
      ))}
    </ul>
  );
}
