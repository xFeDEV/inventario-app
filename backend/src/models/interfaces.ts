// IA-CONSULTA: Definición de tipos para el dominio de inventario e-commerce
// IA-SUGERENCIA: Interfaces TypeScript + enum para TipoMovimiento que restrinja valores válidos
// IA-DECISION: Usar interfaces (no clases) porque son contratos de forma sin overhead en runtime.
//   El enum TipoMovimiento garantiza type-safety: solo ENTRADA, SALIDA o AJUSTE son válidos.
//   stock_actual vive en Producto (decisión de diseño del negocio) y se actualiza con cada movimiento.

export enum TipoMovimiento {
  ENTRADA = 'ENTRADA',
  SALIDA = 'SALIDA',
  AJUSTE = 'AJUSTE',
}

export interface Producto {
  id: number;
  sku: string;
  nombre: string;
  categoria: string;
  precio: number;
  stock_actual: number;
  stock_minimo: number;
}

export interface Movimiento {
  id: number;
  producto_id: number;
  tipo: TipoMovimiento;
  cantidad: number;
  fecha: string;
  descripcion: string;
}

export interface Alerta {
  producto_id: number;
  sku: string;
  nombre: string;
  stock_actual: number;
  stock_minimo: number;
  deficit: number;
}
