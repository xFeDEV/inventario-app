// IA-CONSULTA: El service anterior usaba "descripcion" (no existe en DDL), no recibía
//   operador_id, y las alertas se computaban al vuelo sin persistencia en alertas_stock.
// IA-SUGERENCIA: Refactorizar para usar operador_id, fecha_movimiento, y gestionar
//   el ciclo de vida de alertas_stock (crear ACTIVA al bajar, marcar RESUELTA al subir).
// IA-DECISION: Al registrar un movimiento, se evalúa el stock resultante:
//   - Si stock < stock_minimo y NO hay alerta ACTIVA → se crea una nueva alerta ACTIVA.
//   - Si stock >= stock_minimo y HAY alerta ACTIVA → se marca como RESUELTA con timestamp.
//   Esto refleja el comportamiento esperado del DDL con la tabla alertas_stock.

import { productos, movimientos, alertas } from '../config/mock-data';
import {
  Producto,
  MovimientoInventario,
  AlertaStock,
  TipoMovimiento,
  EstadoAlerta,
} from '../models/interfaces';

/**
 * Servicio de lógica de negocio del módulo de inventario.
 * Gestiona productos, movimientos de stock y el ciclo de vida de alertas.
 * Actúa como capa intermedia entre los controllers y el almacén de datos.
 */
export class InventarioService {
  /**
   * Obtiene el listado de productos, con filtros opcionales.
   * @param categoria - Filtra por categoría (comparación case-insensitive).
   * @param bajoMinimo - Si es `true`, solo devuelve productos con stock por debajo del mínimo.
   * @returns Lista de productos que cumplen los criterios de filtrado.
   */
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

  /**
   * Busca un producto por su identificador único.
   * @param id - ID del producto a buscar.
   * @returns El producto encontrado o `undefined` si no existe.
   */
  obtenerProductoPorId(id: number): Producto | undefined {
    return productos.find((p) => p.id === id);
  }

  /**
   * Registra un movimiento de inventario y actualiza el stock del producto.
   * Tras la actualización, evalúa si debe crear o resolver una alerta de stock.
   *
   * @param productoId - ID del producto afectado.
   * @param tipo - Tipo de movimiento: ENTRADA (suma), SALIDA (resta) o AJUSTE (reemplazo absoluto).
   * @param cantidad - Unidades del movimiento (siempre positiva).
   * @param operadorId - ID del operador/usuario que ejecuta la operación.
   * @returns Objeto con el movimiento creado, el producto actualizado y, opcionalmente, la alerta afectada.
   * @throws {status: 404} Si el producto no existe.
   * @throws {status: 400} Si la cantidad es inválida o el stock es insuficiente para una SALIDA.
   */
  registrarMovimiento(
    productoId: number,
    tipo: TipoMovimiento,
    cantidad: number,
    operadorId: number
  ): { movimiento: MovimientoInventario; productoActualizado: Producto; alerta?: AlertaStock } {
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

    const nuevoMovimiento: MovimientoInventario = {
      id: movimientos.length + 1,
      producto_id: productoId,
      tipo,
      cantidad,
      operador_id: operadorId,
      fecha_movimiento: new Date().toISOString(),
    };

    movimientos.push(nuevoMovimiento);

    const alertaResultante = this.evaluarAlerta(producto);

    return {
      movimiento: nuevoMovimiento,
      productoActualizado: producto,
      ...(alertaResultante && { alerta: alertaResultante }),
    };
  }

  // IA-CONSULTA: Cómo gestionar el ciclo ACTIVA → RESUELTA de alertas_stock
  // IA-SUGERENCIA: Método privado que se ejecuta tras cada movimiento
  // IA-DECISION: Evaluar post-movimiento garantiza consistencia: cada cambio de stock
  //   se refleja inmediatamente en alertas_stock, simulando un trigger de BD.
  /**
   * Evalúa el estado de stock de un producto y gestiona el ciclo de vida de su alerta.
   * - Crea una alerta ACTIVA si el stock cayó por debajo del mínimo y no existe una.
   * - Resuelve la alerta existente si el stock se normalizó.
   *
   * @param producto - Producto con el stock ya actualizado tras el movimiento.
   * @returns La alerta creada/modificada, o `null` si no hubo cambio en alertas.
   */
  private evaluarAlerta(producto: Producto): AlertaStock | null {
    const alertaActiva = alertas.find(
      (a) => a.producto_id === producto.id && a.estado === EstadoAlerta.ACTIVA
    );

    if (producto.stock_actual < producto.stock_minimo) {
      if (!alertaActiva) {
        const nuevaAlerta: AlertaStock = {
          id: alertas.length + 1,
          producto_id: producto.id,
          estado: EstadoAlerta.ACTIVA,
          creado_en: new Date().toISOString(),
          resuelto_en: null,
        };
        alertas.push(nuevaAlerta);
        return nuevaAlerta;
      }
      return alertaActiva;
    }

    if (alertaActiva && producto.stock_actual >= producto.stock_minimo) {
      alertaActiva.estado = EstadoAlerta.RESUELTA;
      alertaActiva.resuelto_en = new Date().toISOString();
      return alertaActiva;
    }

    return null;
  }

  /**
   * Obtiene todas las alertas de stock que aún están activas.
   * @returns Lista de alertas con estado ACTIVA (productos bajo stock mínimo).
   */
  obtenerAlertas(): AlertaStock[] {
    return alertas.filter((a) => a.estado === EstadoAlerta.ACTIVA);
  }
}
