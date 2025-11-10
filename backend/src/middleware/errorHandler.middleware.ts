import { Request, Response, NextFunction } from 'express';

export function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
): void {
  console.error('Error:', err);

  // Error de Prisma (duplicado, etc.)
  if (err.message.includes('Unique constraint')) {
    res.status(409).json({ error: 'El registro ya existe' });
    return;
  }

  // Error de validación de archivo
  if (err.message.includes('Solo se permiten archivos')) {
    res.status(400).json({ error: err.message });
    return;
  }

  // Error genérico
  res.status(500).json({
    error: 'Error interno del servidor',
    message: process.env.NODE_ENV === 'development' ? err.message : undefined,
  });
}

