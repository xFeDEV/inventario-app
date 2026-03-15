// IA-CONSULTA: Cómo simular una base de datos para desarrollo sin dependencia externa
// IA-SUGERENCIA: Arrays en memoria exportados como "store" mutable, simulando tablas
// IA-DECISION: Mock in-memory permite demostrar toda la lógica de negocio sin configurar
//   MySQL/PostgreSQL. Los arrays son mutables para que los controllers actualicen stock
//   y registren movimientos como lo haría un ORM contra la BD real.

import { Producto, Movimiento, TipoMovimiento } from '../models/interfaces';

export const productos: Producto[] = [
  {
    id: 1,
    sku: 'ELEC-001',
    nombre: 'Laptop Gamer Pro 15"',
    categoria: 'Electrónica',
    precio: 1299.99,
    stock_actual: 25,
    stock_minimo: 10,
  },
  {
    id: 2,
    sku: 'ELEC-002',
    nombre: 'Monitor 4K 27"',
    categoria: 'Electrónica',
    precio: 449.99,
    stock_actual: 8,
    stock_minimo: 15,
  },
  {
    id: 3,
    sku: 'ROPA-001',
    nombre: 'Camiseta Algodón Premium',
    categoria: 'Ropa',
    precio: 29.99,
    stock_actual: 150,
    stock_minimo: 50,
  },
  {
    id: 4,
    sku: 'ROPA-002',
    nombre: 'Jeans Slim Fit',
    categoria: 'Ropa',
    precio: 59.99,
    stock_actual: 3,
    stock_minimo: 20,
  },
  {
    id: 5,
    sku: 'HOGAR-001',
    nombre: 'Juego de Sábanas King',
    categoria: 'Hogar',
    precio: 89.99,
    stock_actual: 40,
    stock_minimo: 10,
  },
  {
    id: 6,
    sku: 'HOGAR-002',
    nombre: 'Lámpara LED Escritorio',
    categoria: 'Hogar',
    precio: 34.99,
    stock_actual: 5,
    stock_minimo: 12,
  },
];

export const movimientos: Movimiento[] = [
  {
    id: 1,
    producto_id: 1,
    tipo: TipoMovimiento.ENTRADA,
    cantidad: 30,
    fecha: '2026-03-10T10:00:00Z',
    descripcion: 'Recepción de proveedor - Orden #1001',
  },
  {
    id: 2,
    producto_id: 1,
    tipo: TipoMovimiento.SALIDA,
    cantidad: 5,
    fecha: '2026-03-11T14:30:00Z',
    descripcion: 'Venta online - Pedido #2045',
  },
  {
    id: 3,
    producto_id: 2,
    tipo: TipoMovimiento.AJUSTE,
    cantidad: -2,
    fecha: '2026-03-12T09:00:00Z',
    descripcion: 'Ajuste por inventario físico - Diferencia detectada',
  },
];
