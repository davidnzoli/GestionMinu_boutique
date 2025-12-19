// // lib/prisma.ts
// import { PrismaClient } from "@prisma/client";


// // On utilise globalThis pour stocker l'instance en dev
// // @ts-ignore
// const globalForPrisma = globalThis.globalForPrisma || {};

// // On crée une instance si elle n'existe pas
// export const prisma =
//   globalForPrisma.prisma ||
//   new PrismaClient({
//     log: ["query"],
//   });

// // En dev, on stocke l'instance pour éviter de la recréer à chaque hot reload
// if (process.env.NODE_ENV !== "production") {
//   // @ts-ignore
//   globalThis.globalForPrisma = globalForPrisma;
//   // @ts-ignore
//   globalThis.globalForPrisma.prisma = prisma;
// }
// lib/prisma.ts
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";

const globalForPrisma = global as unknown as { prisma: PrismaClient };

// Configuration de la connexion PostgreSQL
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    adapter, // On injecte l'adaptateur ici pour Prisma 7
    log: ["query"],
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;