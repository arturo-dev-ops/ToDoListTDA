import { PrismaClient } from '@prisma/client'; // librería de Prisma para interactuar con la base de datos
import { PrismaMariaDb } from '@prisma/adapter-mariadb'; // adaptador de Prisma para NextAuth.js

const connectionString = process.env.DATABASE_URL; // Cadena de conexión a la base de datos desde las variables de entorno

if (!connectionString) { 
    throw new Error('DATABASE_URL is not defined'); 
}

const adapter = new PrismaMariaDb(connectionString); // Adaptador de Prisma para NextAuth.js utilizando la instancia de PrismaClient

export const prisma = new PrismaClient({ adapter }); // exporta el adaptador de Prisma en express y mysql para que pueda ser utilizado en otras partes de la aplicación, como en las rutas de Express.