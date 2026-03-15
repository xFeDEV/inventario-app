// IA-CONSULTA: Cómo estructurar los controllers para productos y movimientos
// IA-SUGERENCIA: Controllers delgados que delegan al service y manejan HTTP
// IA-DECISION: Cada controller recibe Request/Response, parsea parámetros, llama al service
//   y devuelve la respuesta HTTP. Los errores se propagan al middleware centralizado via next().

import { Request, Response, NextFunction } from 'express';
import { InventarioService } from '../services/inventario.service';
import { TipoMovimiento } from '../models/interfaces';

const service = new InventarioService();

export const getProductos = (req: Request, res: Response, next: NextFunction): void => {
  try {
    const categoria = req.query.categoria as string | undefined;
    const bajoMinimoParam = req.query.bajoMinimo as string | undefined;

    let bajoMinimo: boolean | undefined;
    if (bajoMinimoParam !== undefined) {
      bajoMinimo = bajoMinimoParam === 'true';
    }

    const productos = service.obtenerProductos(categoria, bajoMinimo);

    res.json({
      success: true,
      count: productos.length,
      data: productos,
    });
  } catch (error) {
    next(error);
  }
};

export const postMovimiento = (req: Request, res: Response, next: NextFunction): void => {
  try {
    const idParam = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const productoId = parseInt(idParam, 10);

    if (isNaN(productoId)) {
      res.status(400).json({ success: false, message: 'ID de producto inválido' });
      return;
    }

    const { tipo, cantidad, descripcion } = req.body;

    if (!tipo || cantidad === undefined || !descripcion) {
      res.status(400).json({
        success: false,
        message: 'Campos requeridos: tipo (ENTRADA|SALIDA|AJUSTE), cantidad, descripcion',
      });
      return;
    }

    if (!Object.values(TipoMovimiento).includes(tipo)) {
      res.status(400).json({
        success: false,
        message: `Tipo inválido. Valores permitidos: ${Object.values(TipoMovimiento).join(', ')}`,
      });
      return;
    }

    const resultado = service.registrarMovimiento(productoId, tipo, cantidad, descripcion);

    res.status(201).json({
      success: true,
      message: 'Movimiento registrado correctamente',
      data: resultado,
    });
  } catch (error) {
    next(error);
  }
};

export const getAlertas = (_req: Request, res: Response, next: NextFunction): void => {
  try {
    const alertas = service.obtenerAlertas();

    res.json({
      success: true,
      count: alertas.length,
      data: alertas,
    });
  } catch (error) {
    next(error);
  }
};
