// IA-CONSULTA: Los datos mock anteriores no incluían creado_en en productos,
//   usaban "descripcion" y "fecha" en movimientos (campos inexistentes en DDL),
//   y no existía la tabla alertas_stock como array independiente.
// IA-SUGERENCIA: Recrear los 3 arrays como espejo de las 3 tablas del DDL,
//   incluyendo alertas_stock pre-pobladas para productos que ya están bajo mínimo.
// IA-DECISION: Los mock deben reflejar un estado realista de la BD. Los productos
//   con id 2, 4 y 6 tienen stock < stock_minimo, por lo que se crean alertas ACTIVAS
//   desde el inicio. Esto permite probar GET /alertas sin necesidad de generar movimientos.

import {
  Producto,
  MovimientoInventario,
  AlertaStock,
  TipoMovimiento,
  EstadoAlerta,
} from '../models/interfaces';

/** Catálogo de productos en memoria. Simula la tabla `productos`. */
export const productos: Producto[] = [
  {
    id: 1,
    sku: 'ELEC-001',
    nombre: 'Laptop Gamer Pro 15"',
    categoria: 'Electrónica',
    precio: 1299.99,
    stock_actual: 25,
    stock_minimo: 10,
    creado_en: '2026-01-15T08:00:00Z',
  },
  {
    id: 2,
    sku: 'ELEC-002',
    nombre: 'Monitor 4K 27"',
    categoria: 'Electrónica',
    precio: 449.99,
    stock_actual: 8,
    stock_minimo: 15,
    creado_en: '2026-01-15T08:05:00Z',
  },
  {
    id: 3,
    sku: 'ROPA-001',
    nombre: 'Camiseta Algodón Premium',
    categoria: 'Ropa',
    precio: 29.99,
    stock_actual: 150,
    stock_minimo: 50,
    creado_en: '2026-02-01T10:00:00Z',
  },
  {
    id: 4,
    sku: 'ROPA-002',
    nombre: 'Jeans Slim Fit',
    categoria: 'Ropa',
    precio: 59.99,
    stock_actual: 3,
    stock_minimo: 20,
    creado_en: '2026-02-01T10:15:00Z',
  },
  {
    id: 5,
    sku: 'HOGAR-001',
    nombre: 'Juego de Sábanas King',
    categoria: 'Hogar',
    precio: 89.99,
    stock_actual: 40,
    stock_minimo: 10,
    creado_en: '2026-02-10T12:00:00Z',
  },
  {
    id: 6,
    sku: 'HOGAR-002',
    nombre: 'Lámpara LED Escritorio',
    categoria: 'Hogar',
    precio: 34.99,
    stock_actual: 5,
    stock_minimo: 12,
    creado_en: '2026-02-10T12:30:00Z',
  },
];

/** Historial de movimientos en memoria. Simula la tabla `movimientos_inventario`. */
export const movimientos: MovimientoInventario[] = [
  {
    id: 1,
    producto_id: 1,
    tipo: TipoMovimiento.ENTRADA,
    cantidad: 30,
    operador_id: 1,
    fecha_movimiento: '2026-03-10T10:00:00Z',
  },
  {
    id: 2,
    producto_id: 1,
    tipo: TipoMovimiento.SALIDA,
    cantidad: 5,
    operador_id: 1,
    fecha_movimiento: '2026-03-11T14:30:00Z',
  },
  {
    id: 3,
    producto_id: 2,
    tipo: TipoMovimiento.AJUSTE,
    cantidad: 8,
    operador_id: 2,
    fecha_movimiento: '2026-03-12T09:00:00Z',
  },
];

/** Alertas de stock activas en memoria. Simula la tabla `alertas_stock`. */
export const alertas: AlertaStock[] = [
  {
    id: 1,
    producto_id: 2,
    estado: EstadoAlerta.ACTIVA,
    creado_en: '2026-03-12T09:01:00Z',
    resuelto_en: null,
  },
  {
    id: 2,
    producto_id: 4,
    estado: EstadoAlerta.ACTIVA,
    creado_en: '2026-03-01T08:00:00Z',
    resuelto_en: null,
  },
  {
    id: 3,
    producto_id: 6,
    estado: EstadoAlerta.ACTIVA,
    creado_en: '2026-03-05T11:00:00Z',
    resuelto_en: null,
  },
];
