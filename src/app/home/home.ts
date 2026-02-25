import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [],
  template: `
    <div class="text-center mt-5">
      <h1 class="display-4">Bienvenido a De María - Librería y rosarios</h1>
      <p class="lead mt-4">Explora nuestro catálogo de libros católicos, rosarios artesanales, manillas y más.</p>
      <p>¡Personaliza tu rosario único o descubre lecturas espirituales!</p>
      <div class="mt-5">
        <button class="btn btn-primary btn-lg me-3">Ver Libros</button>
        <button class="btn btn-outline-primary btn-lg">Ver Rosarios</button>
      </div>
    </div>
  `,
  styles: [`
    h1 { font-weight: bold; color: var(--bs-primary); }
  `]
})
export class HomeComponent {}