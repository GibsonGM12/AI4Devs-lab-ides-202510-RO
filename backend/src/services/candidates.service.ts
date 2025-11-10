import { PrismaClient } from '@prisma/client';
import { CreateCandidateDto } from '../types/candidate.types';
import path from 'path';

const prisma = new PrismaClient();

export async function createCandidate(
  data: CreateCandidateDto,
  recruiterId: number,
  cvFilePath?: string
) {
  // Verificar si el email ya existe
  const existingCandidate = await prisma.candidate.findUnique({
    where: { email: data.email },
  });

  if (existingCandidate) {
    throw new Error('Ya existe un candidato con este email');
  }

  // Crear candidato con relaciones
  const candidate = await prisma.candidate.create({
    data: {
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      phone: data.phone,
      address: data.address,
      cvPath: cvFilePath,
      recruiterId,
      education: {
        create: data.education.map((edu) => ({
          institution: edu.institution,
          degree: edu.degree,
          field: edu.field,
          startDate: edu.startDate ? new Date(edu.startDate) : null,
          endDate: edu.endDate ? new Date(edu.endDate) : null,
          description: edu.description,
        })),
      },
      workExperience: {
        create: data.workExperience.map((work) => ({
          company: work.company,
          position: work.position,
          startDate: work.startDate ? new Date(work.startDate) : null,
          endDate: work.endDate ? new Date(work.endDate) : null,
          description: work.description,
          responsibilities: work.responsibilities,
        })),
      },
    },
    include: {
      education: true,
      workExperience: true,
      recruiter: {
        select: {
          id: true,
          email: true,
          name: true,
        },
      },
    },
  });

  return candidate;
}

export async function getCandidates(recruiterId?: number) {
  const where: any = {};
  
  if (recruiterId) {
    where.recruiterId = recruiterId;
  }

  const candidates = await prisma.candidate.findMany({
    where,
    include: {
      education: true,
      workExperience: true,
      recruiter: {
        select: {
          id: true,
          email: true,
          name: true,
        },
      },
    },
    orderBy: {
      createdAt: 'desc',
    },
  });

  return candidates;
}

