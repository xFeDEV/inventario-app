// IA-CONSULTA: Las interfaces originales no coincidían con el DDL real de la BD.
//   Producto le faltaba creado_en. Movimiento tenía "descripcion" (inexistente en DDL)
//   y le faltaba operador_id. Alerta era un DTO computado, no un reflejo de alertas_stock.
// IA-SUGERENCIA: Reescribir interfaces como espejo 1:1 de las tablas del DDL.
//   Agregar enum EstadoAlerta. Renombrar a MovimientoInventario y AlertaStock.
// IA-DECISION: Las interfaces TypeScript DEBEN ser un contrato fiel al schema de BD.
//   Cualquier DTO derivado (como déficit calculado) se resuelve en la capa de servicio,
//   no en la definición del modelo. Esto evita drift entre código y base de datos.

/** Tipos válidos de movimiento de inventario según el DDL (tipo_movimiento). */
export enum TipoMovimiento {
  ENTRADA = 'ENTRADA',
  SALIDA = 'SALIDA',
  AJUSTE = 'AJUSTE',
}

/** Ciclo de vida de una alerta de stock según el DDL (estado_alerta). */
export enum EstadoAlerta {
  ACTIVA = 'ACTIVA',
  RESUELTA = 'RESUELTA',
}

/**
 * Producto del catálogo e-commerce.
 * Reflejo 1:1 de la tabla `productos` del DDL.
 * El campo `stock_actual` se actualiza con cada movimiento registrado.
 */
export interface Producto {
  id: number;
  sku: string;
  nombre: string;
  categoria: string;
  precio: number;
  stock_actual: number;
  stock_minimo: number;
  creado_en: string;
}

/**
 * Registro de un movimiento de inventario (entrada, salida o ajuste).
 * Reflejo 1:1 de la tabla `movimientos_inventario` del DDL.
 * Cada movimiento queda vinculado al operador que lo ejecutó.
 */
export interface MovimientoInventario {
  id: number;
  producto_id: number;
  tipo: TipoMovimiento;
  cantidad: number;
  operador_id: number;
  fecha_movimiento: string;
}

/**
 * Alerta generada cuando el stock de un producto cae por debajo de su mínimo.
 * Reflejo 1:1 de la tabla `alertas_stock` del DDL.
 * Se resuelve automáticamente (estado → RESUELTA) cuando el stock se normaliza.
 */
export interface AlertaStock {
  id: number;
  producto_id: number;
  estado: EstadoAlerta;
  creado_en: string;
  resuelto_en: string | null;
}
