// IA-CONSULTA: El controller anterior pedía "descripcion" en el body del POST,
//   campo que no existe en la tabla movimientos_inventario del DDL.
// IA-SUGERENCIA: Reemplazar "descripcion" por "operador_id" como campo requerido,
//   alineando la validación del body con las columnas NOT NULL del DDL.
// IA-DECISION: El controller valida que el body contenga tipo, cantidad y operador_id.
//   operador_id simula la FK a una tabla de operadores/usuarios del sistema.
//   La respuesta ahora incluye la alerta generada/resuelta si aplica.

import { Request, Response, NextFunction } from 'express';
import { InventarioService } from '../services/inventario.service';
import { TipoMovimiento } from '../models/interfaces';

const service = new InventarioService();

/**
 * GET /api/productos
 * Lista productos del inventario con filtros opcionales por categoría y estado de stock.
 * @query categoria - Nombre de categoría para filtrar (opcional).
 * @query bajoMinimo - "true" para mostrar solo productos bajo stock mínimo (opcional).
 */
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

/**
 * POST /api/productos/:id/movimiento
 * Registra un movimiento de inventario (entrada, salida o ajuste) sobre un producto.
 * Actualiza el stock y gestiona alertas automáticamente.
 * @param id - ID del producto (path param).
 * @body tipo - Tipo de movimiento: ENTRADA | SALIDA | AJUSTE.
 * @body cantidad - Cantidad de unidades (entero positivo).
 * @body operador_id - ID del operador que realiza la operación.
 * @returns 201 con el movimiento registrado, producto actualizado y alerta si aplica.
 */
export const postMovimiento = (req: Request, res: Response, next: NextFunction): void => {
  try {
    const idParam = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
    const productoId = parseInt(idParam, 10);

    if (isNaN(productoId)) {
      res.status(400).json({ success: false, message: 'ID de producto inválido' });
      return;
    }

    const { tipo, cantidad, operador_id } = req.body;

    if (!tipo || cantidad === undefined || !operador_id) {
      res.status(400).json({
        success: false,
        message: 'Campos requeridos: tipo (ENTRADA|SALIDA|AJUSTE), cantidad, operador_id',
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

    const resultado = service.registrarMovimiento(productoId, tipo, cantidad, operador_id);

    res.status(201).json({
      success: true,
      message: 'Movimiento registrado correctamente',
      data: resultado,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/alertas
 * Devuelve todas las alertas de stock con estado ACTIVA.
 * Una alerta se genera cuando stock_actual < stock_minimo de un producto.
 */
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
