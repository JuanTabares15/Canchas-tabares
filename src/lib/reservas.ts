export const HORAS_ABIERTAS = { inicio: 8, fin: 22 } as const;
export const DURACION_MINIMA = 1;
export const DURACION_MAXIMA = 4;

export function calcularTotal(precioHora: number, horaInicio: number, horaFin: number) {
  const horas = horaFin - horaInicio;
  return precioHora * horas;
}

export function horasDisponibles(ocupadas: { horaInicio: number; horaFin: number }[]) {
  const slots: number[] = [];
  for (let h = HORAS_ABIERTAS.inicio; h < HORAS_ABIERTAS.fin; h++) {
    const ocupada = ocupadas.some((r) => h >= r.horaInicio && h < r.horaFin);
    if (!ocupada) slots.push(h);
  }
  return slots;
}

export function finValido(horaInicio: number, horaFin: number) {
  return (
    horaFin > horaInicio &&
    horaInicio >= HORAS_ABIERTAS.inicio &&
    horaFin <= HORAS_ABIERTAS.fin &&
    horaFin - horaInicio >= DURACION_MINIMA &&
    horaFin - horaInicio <= DURACION_MAXIMA
  );
}

export function formatearHora(h: number) {
  return `${String(h).padStart(2, "0")}:00`;
}

export function inicioDelDia(fecha: string) {
  const d = new Date(fecha + "T12:00:00");
  d.setHours(0, 0, 0, 0);
  return d;
}

export function finDelDia(fecha: string) {
  const d = new Date(fecha + "T12:00:00");
  d.setHours(23, 59, 59, 999);
  return d;
}
