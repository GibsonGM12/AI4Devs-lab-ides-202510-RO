import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function searchInstitutions(query: string) {
  const institutions = await prisma.institution.findMany({
    where: {
      name: {
        contains: query,
        mode: 'insensitive',
      },
    },
    take: 10,
    orderBy: {
      name: 'asc',
    },
  });

  return institutions;
}

export async function searchCompanies(query: string) {
  const companies = await prisma.company.findMany({
    where: {
      name: {
        contains: query,
        mode: 'insensitive',
      },
    },
    take: 10,
    orderBy: {
      name: 'asc',
    },
  });

  return companies;
}

export async function createInstitution(name: string) {
  // Verificar si ya existe
  const existing = await prisma.institution.findUnique({
    where: { name },
  });

  if (existing) {
    return existing;
  }

  // Crear nueva institución
  return prisma.institution.create({
    data: { name },
  });
}

export async function createCompany(name: string) {
  // Verificar si ya existe
  const existing = await prisma.company.findUnique({
    where: { name },
  });

  if (existing) {
    return existing;
  }

  // Crear nueva empresa
  return prisma.company.create({
    data: { name },
  });
}

