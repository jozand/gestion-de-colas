/* ================================================
   Arreglo necesario para Prisma 7 cuando se usa
   el cliente fuera de un entorno Next.js
================================================= */
process.env.NODE_CLIENT = "true";

/* ================================================
   Imports
================================================= */
import { PrismaClient, Rol } from "@/generated/prisma";

/* ================================================
   Inicialización correcta del cliente
================================================= */
const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Iniciando seed...");

  // Roles tipados
  const roles: Rol[] = [Rol.ADMIN, Rol.VENTANILLA, Rol.KIOSKO, Rol.TV];

  // Crear usuarios de prueba
  await Promise.all(
    roles.map((rol) =>
      prisma.usuario.upsert({
        where: { email: `${rol.toLowerCase()}@demo.com` },
        update: {},
        create: {
          nombre: `${rol} Demo`,
          email: `${rol.toLowerCase()}@demo.com`,
          passwordHash:
            "$2a$10$PuuIRJQFQ09g6wAuHbN.1O49YUE4O4UjYJ7pBbrg4rzReWMe/Ix8K", // demo123
          rol,
        },
      })
    )
  );

  console.log("🌱 Usuarios creados");

  // Gestiones base
  const gestion1 = await prisma.gestion.create({
    data: { nombre: "Información General" },
  });

  const gestion2 = await prisma.gestion.create({
    data: { nombre: "Pagos" },
  });

  console.log("🌱 Gestiones creadas");

  // Ventanillas base
  const vent1 = await prisma.ventanilla.create({
    data: { nombre: "Ventanilla 1" },
  });

  const vent2 = await prisma.ventanilla.create({
    data: { nombre: "Ventanilla 2" },
  });

  console.log("🌱 Ventanillas creadas");

  // Asignar gestiones
  await prisma.ventanillaGestion.createMany({
    data: [
      { ventanillaId: vent1.ventanillaId, gestionId: gestion1.gestionId },
      { ventanillaId: vent1.ventanillaId, gestionId: gestion2.gestionId },
      { ventanillaId: vent2.ventanillaId, gestionId: gestion1.gestionId },
    ],
  });

  console.log("🌱 Gestiones asignadas");

  console.log("🌱 Seed completado con éxito");
}

main()
  .catch((error: unknown) => {
    console.error("❌ Error en seed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
