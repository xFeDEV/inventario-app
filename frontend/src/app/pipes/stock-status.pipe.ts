// IA-CONSULTA: Qué pipe personalizado agregar para enriquecer la UI del inventario
// IA-SUGERENCIA: Un pipe que reciba un producto y retorne un objeto { label, severity }
//   para renderizar badges de estado de stock con p-tag de PrimeNG
// IA-DECISION: El pipe encapsula la lógica de negocio de clasificación de stock:
//   - CRÍTICO (danger): stock_actual = 0
//   - BAJO (warn): stock_actual < stock_minimo
//   - NORMAL (success): stock_actual >= stock_minimo
//   Esto mantiene el template limpio y la lógica reutilizable en cualquier vista.

import { Pipe, PipeTransform } from '@angular/core';
import { Producto } from '../models/interfaces';

export interface StockStatus {
  label: string;
  severity: 'danger' | 'warn' | 'success' | 'info';
  icon: string;
}

@Pipe({ name: 'stockStatus', standalone: true })
export class StockStatusPipe implements PipeTransform {
  transform(producto: Producto): StockStatus {
    if (producto.stock_actual === 0) {
      return { label: 'Sin stock', severity: 'danger', icon: 'pi pi-times-circle' };
    }
    if (producto.stock_actual < producto.stock_minimo) {
      return { label: 'Bajo mínimo', severity: 'warn', icon: 'pi pi-exclamation-triangle' };
    }
    return { label: 'Normal', severity: 'success', icon: 'pi pi-check-circle' };
  }
}
