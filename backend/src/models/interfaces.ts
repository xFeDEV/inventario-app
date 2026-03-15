// IA-CONSULTA: Las interfaces originales no coincidían con el DDL real de la BD.
//   Producto le faltaba creado_en. Movimiento tenía "descripcion" (inexistente en DDL)
//   y le faltaba operador_id. Alerta era un DTO computado, no un reflejo de alertas_stock.
// IA-SUGERENCIA: Reescribir interfaces como espejo 1:1 de las tablas del DDL.
//   Agregar enum EstadoAlerta. Renombrar a MovimientoInventario y AlertaStock.
// IA-DECISION: Las interfaces TypeScript DEBEN ser un contrato fiel al schema de BD.
//   Cualquier DTO derivado (como déficit calculado) se resuelve en la capa de servicio,
//   no en la definición del modelo. Esto evita drift entre código y base de datos.

export enum TipoMovimiento {
  ENTRADA = 'ENTRADA',
  SALIDA = 'SALIDA',
  AJUSTE = 'AJUSTE',
}

export enum EstadoAlerta {
  ACTIVA = 'ACTIVA',
  RESUELTA = 'RESUELTA',
}

// Reflejo de: CREATE TABLE productos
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

// Reflejo de: CREATE TABLE movimientos_inventario
export interface MovimientoInventario {
  id: number;
  producto_id: number;
  tipo: TipoMovimiento;
  cantidad: number;
  operador_id: number;
  fecha_movimiento: string;
}

// Reflejo de: CREATE TABLE alertas_stock
export interface AlertaStock {
  id: number;
  producto_id: number;
  estado: EstadoAlerta;
  creado_en: string;
  resuelto_en: string | null;
}
