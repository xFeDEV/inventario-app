// IA-CONSULTA: Dónde ubicar la lógica de negocio para filtrado de productos,
//   registro de movimientos con actualización de stock, y generación de alertas
// IA-SUGERENCIA: Capa de servicios separada de controllers para respetar SRP
// IA-DECISION: El service encapsula TODA la lógica de negocio (cálculos de stock,
//   validaciones de cantidad, generación de alertas). Los controllers solo orquestan
//   request/response. Esto facilita testing unitario y migración futura a BD real.

import { productos, movimientos } from '../config/mock-data';
import { Producto, Movimiento, Alerta, TipoMovimiento } from '../models/interfaces';

export class InventarioService {
  obtenerProductos(categoria?: string, bajoMinimo?: boolean): Producto[] {
    let resultado = [...productos];

    if (categoria) {
      resultado = resultado.filter(
        (p) => p.categoria.toLowerCase() === categoria.toLowerCase()
      );
    }

    if (bajoMinimo === true) {
      resultado = resultado.filter((p) => p.stock_actual < p.stock_minimo);
    }

    return resultado;
  }

  obtenerProductoPorId(id: number): Producto | undefined {
    return productos.find((p) => p.id === id);
  }

  registrarMovimiento(
    productoId: number,
    tipo: TipoMovimiento,
    cantidad: number,
    descripcion: string
  ): { movimiento: Movimiento; productoActualizado: Producto } {
    const producto = productos.find((p) => p.id === productoId);
    if (!producto) {
      throw { status: 404, message: `Producto con id ${productoId} no encontrado` };
    }

    if (cantidad <= 0) {
      throw { status: 400, message: 'La cantidad debe ser mayor a 0' };
    }

    let nuevoStock = producto.stock_actual;

    switch (tipo) {
      case TipoMovimiento.ENTRADA:
        nuevoStock += cantidad;
        break;
      case TipoMovimiento.SALIDA:
        if (cantidad > producto.stock_actual) {
          throw {
            status: 400,
            message: `Stock insuficiente. Disponible: ${producto.stock_actual}, solicitado: ${cantidad}`,
          };
        }
        nuevoStock -= cantidad;
        break;
      case TipoMovimiento.AJUSTE:
        nuevoStock = cantidad;
        break;
      default:
        throw { status: 400, message: `Tipo de movimiento inválido: ${tipo}` };
    }

    producto.stock_actual = nuevoStock;

    const nuevoMovimiento: Movimiento = {
      id: movimientos.length + 1,
      producto_id: productoId,
      tipo,
      cantidad,
      fecha: new Date().toISOString(),
      descripcion,
    };

    movimientos.push(nuevoMovimiento);

    return { movimiento: nuevoMovimiento, productoActualizado: producto };
  }

  obtenerAlertas(): Alerta[] {
    return productos
      .filter((p) => p.stock_actual < p.stock_minimo)
      .map((p) => ({
        producto_id: p.id,
        sku: p.sku,
        nombre: p.nombre,
        stock_actual: p.stock_actual,
        stock_minimo: p.stock_minimo,
        deficit: p.stock_minimo - p.stock_actual,
      }));
  }
}
