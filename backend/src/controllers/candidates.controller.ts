import { Request, Response } from 'express';
import { createCandidate, getCandidates } from '../services/candidates.service';
import { AuthRequest } from '../types/auth.types';
import path from 'path';

export async function createCandidateController(req: Request, res: Response): Promise<void> {
  try {
    // Parsear education y workExperience si vienen como strings JSON
    let body = { ...req.body };
    
    if (typeof body.education === 'string') {
      try {
        body.education = JSON.parse(body.education);
      } catch (e) {
        res.status(400).json({ error: 'Formato inválido en educación' });
        return;
      }
    }
    
    if (typeof body.workExperience === 'string') {
      try {
        body.workExperience = JSON.parse(body.workExperience);
      } catch (e) {
        res.status(400).json({ error: 'Formato inválido en experiencia laboral' });
        return;
      }
    }

    // Validar campos requeridos después de parsear
    const validationErrors: any[] = [];
    
    if (!body.firstName || typeof body.firstName !== 'string' || body.firstName.trim() === '') {
      validationErrors.push({ field: 'firstName', message: 'Nombre es requerido' });
    }
    
    if (!body.lastName || typeof body.lastName !== 'string' || body.lastName.trim() === '') {
      validationErrors.push({ field: 'lastName', message: 'Apellido es requerido' });
    }
    
    if (!body.email || typeof body.email !== 'string' || body.email.trim() === '') {
      validationErrors.push({ field: 'email', message: 'Email es requerido' });
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(body.email)) {
        validationErrors.push({ field: 'email', message: 'Email inválido' });
      }
    }
    
    if (!body.phone || typeof body.phone !== 'string' || body.phone.trim() === '') {
      validationErrors.push({ field: 'phone', message: 'Teléfono es requerido' });
    }
    
    if (!Array.isArray(body.education)) {
      validationErrors.push({ field: 'education', message: 'Educación debe ser un array' });
    }
    
    if (!Array.isArray(body.workExperience)) {
      validationErrors.push({ field: 'workExperience', message: 'Experiencia laboral debe ser un array' });
    }
    
    if (validationErrors.length > 0) {
      res.status(400).json({ errors: validationErrors });
      return;
    }

    const authReq = req as AuthRequest;
    if (!authReq.user) {
      res.status(401).json({ error: 'No autenticado' });
      return;
    }

    // Obtener ruta del archivo CV si existe
    let cvFilePath: string | undefined;
    if (req.file) {
      cvFilePath = path.relative(process.cwd(), req.file.path);
    }

    const candidate = await createCandidate(body, authReq.user.id, cvFilePath);
    res.status(201).json(candidate);
  } catch (error: any) {
    if (error.message.includes('Ya existe')) {
      res.status(409).json({ error: error.message });
    } else {
      res.status(500).json({ error: error.message || 'Error al crear candidato' });
    }
  }
}

export async function getCandidatesController(req: Request, res: Response): Promise<void> {
  try {
    const authReq = req as AuthRequest;
    if (!authReq.user) {
      res.status(401).json({ error: 'No autenticado' });
      return;
    }

    // Solo obtener candidatos del reclutador actual
    const candidates = await getCandidates(authReq.user.id);
    res.json(candidates);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error al obtener candidatos' });
  }
}

