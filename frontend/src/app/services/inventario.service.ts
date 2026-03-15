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

@Injectable({ providedIn: 'root' })
export class InventarioService {
  private readonly apiUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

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

  registrarMovimiento(
    productoId: number,
    movimiento: MovimientoRequest
  ): Observable<ApiResponse<MovimientoResponse>> {
    return this.http.post<ApiResponse<MovimientoResponse>>(
      `${this.apiUrl}/productos/${productoId}/movimiento`,
      movimiento
    );
  }

  getAlertas(): Observable<ApiResponse<AlertaStock[]>> {
    return this.http.get<ApiResponse<AlertaStock[]>>(`${this.apiUrl}/alertas`);
  }
}
