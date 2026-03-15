// IA-CONSULTA: Cómo estructurar el dashboard principal de inventario con PrimeNG en Angular 21
// IA-SUGERENCIA: Componente standalone que combine p-table, formulario reactivo, alertas y toast
// IA-DECISION: Un solo componente dashboard porque el alcance es una pantalla de gestión.
//   Se usa signals para estado reactivo (Angular 21). El formulario usa ReactiveFormsModule
//   con validadores. Tras cada movimiento se recargan productos y alertas para consistencia.

import { Component, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

import { TableModule } from 'primeng/table';
import { Select } from 'primeng/select';
import { ToggleSwitch } from 'primeng/toggleswitch';
import { InputNumber } from 'primeng/inputnumber';
import { ButtonModule } from 'primeng/button';
import { Tag } from 'primeng/tag';
import { Toast } from 'primeng/toast';
import { Toolbar } from 'primeng/toolbar';
import { MessageService } from 'primeng/api';
import { ProgressSpinner } from 'primeng/progressspinner';
import { FormsModule } from '@angular/forms';

import { InventarioService } from '../../services/inventario.service';
import { Producto, AlertaStock, TipoMovimiento } from '../../models/interfaces';
import { StockStatusPipe, StockStatus } from '../../pipes/stock-status.pipe';

@Component({
  selector: 'app-inventario-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    TableModule,
    Select,
    ToggleSwitch,
    InputNumber,
    ButtonModule,
    Tag,
    Toast,
    Toolbar,
    ProgressSpinner,
  ],
  providers: [MessageService],
  templateUrl: './inventario-dashboard.component.html',
  styleUrl: './inventario-dashboard.component.scss',
})
export class InventarioDashboardComponent implements OnInit {
  productos = signal<Producto[]>([]);
  alertas = signal<AlertaStock[]>([]);
  loading = signal(true);
  submitting = signal(false);

  filtroCategoria = signal<string | null>(null);
  filtroBajoMinimo = signal(false);

  productosFiltrados = computed(() => {
    let resultado = this.productos();
    const cat = this.filtroCategoria();
    if (cat) {
      resultado = resultado.filter(
        (p) => p.categoria.toLowerCase() === cat.toLowerCase()
      );
    }
    if (this.filtroBajoMinimo()) {
      resultado = resultado.filter((p) => p.stock_actual < p.stock_minimo);
    }
    return resultado;
  });

  categorias = computed(() => {
    const cats = [...new Set(this.productos().map((p) => p.categoria))];
    return cats.map((c) => ({ label: c, value: c }));
  });

  tiposMovimiento = [
    { label: 'Entrada', value: TipoMovimiento.ENTRADA },
    { label: 'Salida', value: TipoMovimiento.SALIDA },
    { label: 'Ajuste', value: TipoMovimiento.AJUSTE },
  ];

  productosSelect = computed(() =>
    this.productos().map((p) => ({ label: `${p.sku} - ${p.nombre}`, value: p.id }))
  );

  movimientoForm: FormGroup;
  stockStatusPipe = new StockStatusPipe();

  constructor(
    private inventarioService: InventarioService,
    private messageService: MessageService,
    private fb: FormBuilder
  ) {
    this.movimientoForm = this.fb.group({
      producto_id: [null, Validators.required],
      tipo: [null, Validators.required],
      cantidad: [1, [Validators.required, Validators.min(1)]],
      operador_id: [1, [Validators.required, Validators.min(1)]],
    });
  }

  ngOnInit(): void {
    this.cargarDatos();
  }

  cargarDatos(): void {
    this.loading.set(true);
    this.inventarioService.getProductos().subscribe({
      next: (res) => {
        this.productos.set(res.data);
        this.loading.set(false);
      },
      error: () => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudieron cargar los productos',
        });
        this.loading.set(false);
      },
    });

    this.inventarioService.getAlertas().subscribe({
      next: (res) => this.alertas.set(res.data),
      error: () => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'No se pudieron cargar las alertas',
        });
      },
    });
  }

  getStockStatus(producto: Producto): StockStatus {
    return this.stockStatusPipe.transform(producto);
  }

  onCategoriaChange(value: string | null): void {
    this.filtroCategoria.set(value);
  }

  onBajoMinimoChange(value: boolean): void {
    this.filtroBajoMinimo.set(value);
  }

  registrarMovimiento(): void {
    if (this.movimientoForm.invalid) {
      this.movimientoForm.markAllAsTouched();
      return;
    }

    this.submitting.set(true);
    const { producto_id, tipo, cantidad, operador_id } = this.movimientoForm.value;

    this.inventarioService
      .registrarMovimiento(producto_id, { tipo, cantidad, operador_id })
      .subscribe({
        next: (res) => {
          this.messageService.add({
            severity: 'success',
            summary: 'Movimiento Registrado',
            detail: `${tipo} de ${cantidad} unidades procesada correctamente`,
          });

          if (res.data.alerta) {
            const alertaMsg =
              res.data.alerta.estado === 'RESUELTA'
                ? 'Alerta resuelta: stock normalizado'
                : 'Nueva alerta: stock bajo mínimo';
            this.messageService.add({
              severity: res.data.alerta.estado === 'RESUELTA' ? 'info' : 'warn',
              summary: 'Alerta de Stock',
              detail: alertaMsg,
            });
          }

          this.movimientoForm.reset({ cantidad: 1, operador_id: 1 });
          this.submitting.set(false);
          this.cargarDatos();
        },
        error: (err) => {
          const message = err.error?.error?.message || 'Error al registrar el movimiento';
          this.messageService.add({
            severity: 'error',
            summary: 'Error',
            detail: message,
          });
          this.submitting.set(false);
        },
      });
  }

  getNombreProductoAlerta(productoId: number): string {
    const producto = this.productos().find((p) => p.id === productoId);
    return producto ? `${producto.sku} - ${producto.nombre}` : `Producto #${productoId}`;
  }

  getStockInfoAlerta(productoId: number): { actual: number; minimo: number } {
    const producto = this.productos().find((p) => p.id === productoId);
    return producto
      ? { actual: producto.stock_actual, minimo: producto.stock_minimo }
      : { actual: 0, minimo: 0 };
  }
}
