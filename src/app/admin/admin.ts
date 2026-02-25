import { Component } from '@angular/core';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [],
  template: `
    <div class="container mt-5">
      <h2>Panel de Administración - De María</h2>
      <p class="lead">Aquí gestionarás inventario, pedidos y clientes.</p>
      <div class="alert alert-info mt-4">
        <strong>Próximamente:</strong> Login requerido para acceder.
      </div>
      <div class="mt-4">
        <button class="btn btn-outline-primary me-2">Inventario</button>
        <button class="btn btn-outline-primary">Pedidos</button>
      </div>
    </div>
  `,
  styles: []
})
export class AdminComponent {}