// IA-CONSULTA: Cómo tipar las respuestas del backend en el frontend Angular
// IA-SUGERENCIA: Duplicar las interfaces del backend y agregar un wrapper ApiResponse
// IA-DECISION: Se replican los tipos del DDL en el frontend para type-safety end-to-end.
//   ApiResponse<T> tipifica la envoltura { success, count, data } del backend.
//   Esto evita usar 'any' y permite autocompletado en templates.

/** Tipos de movimiento de inventario alineados con el enum `tipo_movimiento` del DDL. */
export enum TipoMovimiento {
  ENTRADA = 'ENTRADA',
  SALIDA = 'SALIDA',
  AJUSTE = 'AJUSTE',
}

/** Estado del ciclo de vida de una alerta de stock. */
export enum EstadoAlerta {
  ACTIVA = 'ACTIVA',
  RESUELTA = 'RESUELTA',
}

/** Producto del catálogo. Espejo de la tabla `productos` del DDL. */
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

/** Registro de un movimiento de inventario. Espejo de `movimientos_inventario`. */
export interface MovimientoInventario {
  id: number;
  producto_id: number;
  tipo: TipoMovimiento;
  cantidad: number;
  operador_id: number;
  fecha_movimiento: string;
}

/** Alerta de stock bajo. Espejo de `alertas_stock`. Se resuelve al normalizar stock. */
export interface AlertaStock {
  id: number;
  producto_id: number;
  estado: EstadoAlerta;
  creado_en: string;
  resuelto_en: string | null;
}

/** Envoltura genérica de las respuestas JSON del backend. */
export interface ApiResponse<T> {
  success: boolean;
  count?: number;
  data: T;
  message?: string;
}

/** Payload enviado al backend para registrar un movimiento de inventario. */
export interface MovimientoRequest {
  tipo: TipoMovimiento;
  cantidad: number;
  operador_id: number;
}

/** Respuesta del backend tras registrar un movimiento: incluye el movimiento, el producto actualizado y la alerta afectada (si aplica). */
export interface MovimientoResponse {
  movimiento: MovimientoInventario;
  productoActualizado: Producto;
  alerta?: AlertaStock;
}
