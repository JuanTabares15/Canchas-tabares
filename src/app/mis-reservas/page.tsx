import { ListaReservas } from "@/components/ListaReservas";

type Props = { searchParams: Promise<{ nueva?: string }> };

export default async function MisReservasPage({ searchParams }: Props) {
  const { nueva } = await searchParams;

  return (
    <div>
      <h1 className="text-2xl font-bold text-green-900">Mis reservas</h1>
      <p className="mt-1 text-green-700">
        Historial de reservas del sistema. Puedes cancelar las confirmadas.
      </p>
      {nueva && (
        <p className="mt-4 rounded-lg bg-green-100 px-4 py-3 text-sm text-green-800">
          ✓ Reserva creada correctamente
        </p>
      )}
      <div className="mt-6">
        <ListaReservas destacarId={nueva} />
      </div>
    </div>
  );
}
