import { PrismaClient } from "@prisma/client";

let prisma;

// Prevent multiple instances in development
if (!global.prisma) {
  global.prisma = new PrismaClient();
}
prisma = global.prisma;

export default prisma;
