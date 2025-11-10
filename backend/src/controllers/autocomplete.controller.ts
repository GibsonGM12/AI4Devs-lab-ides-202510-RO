import { Request, Response } from 'express';
import { body, validationResult, query } from 'express-validator';
import {
  searchInstitutions,
  searchCompanies,
  createInstitution,
  createCompany,
} from '../services/autocomplete.service';

export const searchInstitutionsValidation = [
  query('q').notEmpty().withMessage('Query parameter q es requerido'),
];

export async function searchInstitutionsController(req: Request, res: Response): Promise<void> {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ errors: errors.array() });
      return;
    }

    const query = req.query.q as string;
    const institutions = await searchInstitutions(query);
    res.json(institutions);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error al buscar instituciones' });
  }
}

export async function searchCompaniesController(req: Request, res: Response): Promise<void> {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ errors: errors.array() });
      return;
    }

    const query = req.query.q as string;
    const companies = await searchCompanies(query);
    res.json(companies);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error al buscar empresas' });
  }
}

export const createInstitutionValidation = [
  body('name').notEmpty().withMessage('Nombre es requerido'),
];

export async function createInstitutionController(req: Request, res: Response): Promise<void> {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ errors: errors.array() });
      return;
    }

    const { name } = req.body;
    const institution = await createInstitution(name);
    res.json(institution);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error al crear institución' });
  }
}

export const createCompanyValidation = [
  body('name').notEmpty().withMessage('Nombre es requerido'),
];

export async function createCompanyController(req: Request, res: Response): Promise<void> {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ errors: errors.array() });
      return;
    }

    const { name } = req.body;
    const company = await createCompany(name);
    res.json(company);
  } catch (error: any) {
    res.status(500).json({ error: error.message || 'Error al crear empresa' });
  }
}

