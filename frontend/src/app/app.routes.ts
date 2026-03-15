import { Routes } from '@angular/router';
import { InventarioDashboardComponent } from './components/inventario-dashboard/inventario-dashboard.component';

export const routes: Routes = [
  { path: '', component: InventarioDashboardComponent },
  { path: '**', redirectTo: '' },
];
