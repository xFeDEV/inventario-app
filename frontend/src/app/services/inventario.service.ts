// IA-CONSULTA: Cómo consumir la API REST del backend desde Angular con tipado fuerte
// IA-SUGERENCIA: Servicio inyectable con HttpClient y genéricos ApiResponse<T>
// IA-DECISION: Cada método retorna Observable<ApiResponse<T>> con tipado específico.
//   La URL base se centraliza para facilitar cambio entre entornos (dev/prod).
//   Se usa Injectable providedIn:'root' para singleton sin necesidad de módulo.

import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  Producto,
  AlertaStock,
  ApiResponse,
  MovimientoRequest,
  MovimientoResponse,
} from '../models/interfaces';

/**
 * Servicio Angular para consumir la API REST del módulo de inventario.
 * Singleton a nivel de aplicación (providedIn: 'root').
 * Todos los métodos retornan Observables tipados con ApiResponse<T>.
 */
@Injectable({ providedIn: 'root' })
export class InventarioService {
  private readonly apiUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  /**
   * Obtiene el listado de productos del inventario.
   * @param categoria - Filtra por categoría (opcional).
   * @param bajoMinimo - Si `true`, solo devuelve productos bajo stock mínimo (opcional).
   * @returns Observable con la lista de productos.
   */
  getProductos(categoria?: string, bajoMinimo?: boolean): Observable<ApiResponse<Producto[]>> {
    let params = new HttpParams();
    if (categoria) {
      params = params.set('categoria', categoria);
    }
    if (bajoMinimo !== undefined) {
      params = params.set('bajoMinimo', String(bajoMinimo));
    }
    return this.http.get<ApiResponse<Producto[]>>(`${this.apiUrl}/productos`, { params });
  }

  /**
   * Registra un movimiento de inventario sobre un producto.
   * @param productoId - ID del producto afectado.
   * @param movimiento - Payload con tipo, cantidad y operador_id.
   * @returns Observable con el movimiento registrado, producto actualizado y alerta si aplica.
   */
  registrarMovimiento(
    productoId: number,
    movimiento: MovimientoRequest
  ): Observable<ApiResponse<MovimientoResponse>> {
    return this.http.post<ApiResponse<MovimientoResponse>>(
      `${this.apiUrl}/productos/${productoId}/movimiento`,
      movimiento
    );
  }

  /**
   * Obtiene las alertas de stock activas (productos bajo mínimo).
   * @returns Observable con la lista de alertas con estado ACTIVA.
   */
  getAlertas(): Observable<ApiResponse<AlertaStock[]>> {
    return this.http.get<ApiResponse<AlertaStock[]>>(`${this.apiUrl}/alertas`);
  }
}
