import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.reserva.deleteMany();
  await prisma.cancha.deleteMany();

  await prisma.cancha.createMany({
    data: [
      {
        nombre: "Cancha Premium Norte",
        ubicacion: "Av. Los Deportes 120, Zona Norte",
        descripcion:
          "Césped sintético FIFA Quality Pro, iluminación LED y vestuarios con duchas.",
        precioHora: 85000,
        capacidad: 14,
        superficie: "Sintética 5G",
        imagen: "/canchas/premium.jpg",
      },
      {
        nombre: "Arena Centro",
        ubicacion: "Calle 45 #18-30, Centro",
        descripcion: "Cancha 7vs7 ideal para torneos amateur. Estacionamiento gratuito.",
        precioHora: 65000,
        capacidad: 14,
        superficie: "Sintética 4G",
        imagen: "/canchas/arena.jpg",
      },
      {
        nombre: "Futbol Park Sur",
        ubicacion: "Carrera 80 #12-50, Sur",
        descripcion: "Espacio familiar con cafetería y zona de parqueo para bicicletas.",
        precioHora: 55000,
        capacidad: 10,
        superficie: "Sintética 4G",
        imagen: "/canchas/park.jpg",
      },
      {
        nombre: "El Clásico",
        ubicacion: "Km 3 Vía Principal, Periferia",
        descripcion: "Cancha 11vs11 para equipos completos. Marcador electrónico incluido.",
        precioHora: 120000,
        capacidad: 22,
        superficie: "Sintética 5G",
        imagen: "/canchas/clasico.jpg",
      },
    ],
  });

  console.log("Seed: 4 canchas creadas");
}

main()
  .then(() => prisma.$disconnect())
  .catch((e) => {
    console.error(e);
    prisma.$disconnect();
    process.exit(1);
  });
