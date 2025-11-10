import { Request, Response } from 'express';
import { body, validationResult } from 'express-validator';
import { login, getCurrentUser } from '../services/auth.service';
import { requireAuth } from '../middleware/auth.middleware';
import { AuthRequest } from '../types/auth.types';

export const loginValidation = [
  body('email').isEmail().withMessage('Email inválido'),
  body('password').notEmpty().withMessage('Password es requerido'),
];

export async function loginController(req: Request, res: Response): Promise<void> {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      res.status(400).json({ errors: errors.array() });
      return;
    }

    const result = await login(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(401).json({ error: error.message || 'Error en el login' });
  }
}

export async function meController(req: Request, res: Response): Promise<void> {
  try {
    const authReq = req as AuthRequest;
    if (!authReq.user) {
      res.status(401).json({ error: 'No autenticado' });
      return;
    }

    const user = await getCurrentUser(authReq.user.id);
    res.json(user);
  } catch (error: any) {
    res.status(404).json({ error: error.message || 'Usuario no encontrado' });
  }
}

