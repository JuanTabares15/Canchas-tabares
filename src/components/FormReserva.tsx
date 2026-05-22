"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { DURACION_MAXIMA, formatearHora } from "@/lib/reservas";
import { formatoPrecio } from "@/lib/format";

type Props = {
  canchaId: string;
  nombreCancha: string;
  precioHora: number;
};

export function FormReserva({ canchaId, nombreCancha, precioHora }: Props) {
  const router = useRouter();
  const hoy = new Date().toISOString().slice(0, 10);

  const [fecha, setFecha] = useState(hoy);
  const [horaInicio, setHoraInicio] = useState<number | "">("");
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [horasLibres, setHorasLibres] = useState<number[]>([]);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

  const horaFin =
    horaInicio !== "" ? Math.min(Number(horaInicio) + DURACION_MAXIMA, 22) : 0;
  const duracion = horaInicio !== "" ? horaFin - Number(horaInicio) : 0;
  const total = duracion > 0 ? precioHora * duracion : 0;

  const cargarDisponibilidad = useCallback(async () => {
    setError("");
    setHoraInicio("");
    const res = await fetch(`/api/canchas/${canchaId}/disponibilidad?fecha=${fecha}`);
    const data = await res.json();
    if (!res.ok) {
      setError(data.error ?? "Error al cargar disponibilidad");
      setHorasLibres([]);
      return;
    }
    setHorasLibres(data.horasDisponibles);
  }, [canchaId, fecha]);

  useEffect(() => {
    cargarDisponibilidad();
  }, [cargarDisponibilidad]);

  async function enviar(e: React.FormEvent) {
    e.preventDefault();
    if (horaInicio === "") return;
    setCargando(true);
    setError("");

    const res = await fetch("/api/reservas", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        canchaId,
        nombre,
        email,
        telefono,
        fecha,
        horaInicio,
        horaFin: Number(horaInicio) + 1,
      }),
    });

    const data = await res.json();
    setCargando(false);

    if (!res.ok) {
      setError(data.error ?? "No se pudo crear la reserva");
      return;
    }

    router.push(`/mis-reservas?nueva=${data.id}`);
  }

  return (
    <form onSubmit={enviar} className="space-y-5 rounded-xl border border-green-200 bg-white p-6">
      <p className="text-sm text-green-700">
        Reservando: <strong>{nombreCancha}</strong>
      </p>

      <label className="block">
        <span className="text-sm font-medium text-green-800">Fecha</span>
        <input
          type="date"
          min={hoy}
          value={fecha}
          onChange={(e) => setFecha(e.target.value)}
          required
          className="mt-1 w-full rounded-lg border border-green-300 px-3 py-2"
        />
      </label>

      <label className="block">
        <span className="text-sm font-medium text-green-800">Hora de inicio</span>
        <select
          value={horaInicio}
          onChange={(e) => setHoraInicio(e.target.value ? Number(e.target.value) : "")}
          required
          className="mt-1 w-full rounded-lg border border-green-300 px-3 py-2"
        >
          <option value="">Selecciona un horario</option>
          {horasLibres.map((h) => (
            <option key={h} value={h}>
              {formatearHora(h)} – {formatearHora(h + 1)} (1 h)
            </option>
          ))}
        </select>
        {horasLibres.length === 0 && (
          <p className="mt-1 text-sm text-amber-700">Sin horarios libres este día</p>
        )}
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="text-sm font-medium text-green-800">Nombre completo</span>
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
            minLength={2}
            className="mt-1 w-full rounded-lg border border-green-300 px-3 py-2"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-green-800">Teléfono</span>
          <input
            type="tel"
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
            required
            className="mt-1 w-full rounded-lg border border-green-300 px-3 py-2"
          />
        </label>
      </div>

      <label className="block">
        <span className="text-sm font-medium text-green-800">Correo electrónico</span>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="mt-1 w-full rounded-lg border border-green-300 px-3 py-2"
        />
      </label>

      {horaInicio !== "" && (
        <p className="rounded-lg bg-green-50 px-4 py-3 text-sm">
          Total estimado: <strong>{formatoPrecio(total)}</strong> por 1 hora
        </p>
      )}

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={cargando || horaInicio === "" || horasLibres.length === 0}
        className="w-full rounded-lg bg-green-600 py-3 font-medium text-white hover:bg-green-700 disabled:opacity-50"
      >
        {cargando ? "Reservando…" : "Confirmar reserva"}
      </button>
    </form>
  );
}
