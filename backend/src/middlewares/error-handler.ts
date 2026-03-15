// IA-CONSULTA: Estrategia de manejo de errores centralizado en Express
// IA-SUGERENCIA: Middleware de 4 argumentos (err, req, res, next) como último middleware
// IA-DECISION: Centralizar errores en un único punto evita try/catch repetido en cada ruta.
//   Se distinguen errores de negocio (con status) de errores inesperados (500).
//   En producción se ocultaría el stack trace; aquí se incluye para depuración.

import { Request, Response, NextFunction } from 'express';

interface AppError {
  status?: number;
  message: string;
}

export const errorHandler = (
  err: AppError,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  const status = err.status || 500;
  const message = err.message || 'Error interno del servidor';

  console.error(`[ERROR ${status}] ${message}`);

  res.status(status).json({
    success: false,
    error: {
      status,
      message,
    },
  });
};

export const notFoundHandler = (_req: Request, res: Response): void => {
  res.status(404).json({
    success: false,
    error: {
      status: 404,
      message: 'Ruta no encontrada',
    },
  });
};
