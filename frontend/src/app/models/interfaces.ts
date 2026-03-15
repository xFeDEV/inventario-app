// IA-CONSULTA: Cómo tipar las respuestas del backend en el frontend Angular
// IA-SUGERENCIA: Duplicar las interfaces del backend y agregar un wrapper ApiResponse
// IA-DECISION: Se replican los tipos del DDL en el frontend para type-safety end-to-end.
//   ApiResponse<T> tipifica la envoltura { success, count, data } del backend.
//   Esto evita usar 'any' y permite autocompletado en templates.

export enum TipoMovimiento {
  ENTRADA = 'ENTRADA',
  SALIDA = 'SALIDA',
  AJUSTE = 'AJUSTE',
}

export enum EstadoAlerta {
  ACTIVA = 'ACTIVA',
  RESUELTA = 'RESUELTA',
}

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

export interface MovimientoInventario {
  id: number;
  producto_id: number;
  tipo: TipoMovimiento;
  cantidad: number;
  operador_id: number;
  fecha_movimiento: string;
}

export interface AlertaStock {
  id: number;
  producto_id: number;
  estado: EstadoAlerta;
  creado_en: string;
  resuelto_en: string | null;
}

export interface ApiResponse<T> {
  success: boolean;
  count?: number;
  data: T;
  message?: string;
}

export interface MovimientoRequest {
  tipo: TipoMovimiento;
  cantidad: number;
  operador_id: number;
}

export interface MovimientoResponse {
  movimiento: MovimientoInventario;
  productoActualizado: Producto;
  alerta?: AlertaStock;
}
