import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormsModule],
  template: `
    <nav class="navbar navbar-expand-lg" [attr.data-bs-theme]="darkMode ? 'dark' : 'light'">
      <div class="container-fluid">
        <a class="navbar-brand" href="#">De María</a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarContent" aria-controls="navbarContent" aria-expanded="false" aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarContent">
          <ul class="navbar-nav me-auto mb-2 mb-lg-0">
            <li class="nav-item">
              <a class="nav-link" routerLink="/">Tienda</a>
            </li>
            <li class="nav-item">
              <a class="nav-link" routerLink="/admin">Admin</a>
            </li>
          </ul>
          <div class="form-check form-switch">
            <input class="form-check-input" type="checkbox" id="darkSwitch" [(ngModel)]="darkMode" (ngModelChange)="toggleDarkMode()">
            <label class="form-check-label" for="darkSwitch">Modo Oscuro</label>
          </div>
        </div>
      </div>
    </nav>

    <main class="container mt-4" [attr.data-bs-theme]="darkMode ? 'dark' : 'light'">
      <router-outlet></router-outlet>
    </main>
  `,
  styles: [`
  body {
    margin: 0;
    font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  }
`]
})
export class AppComponent {
  darkMode = false; // Por defecto está light mode

  toggleDarkMode() {
    // Aplicamos el tema a todo el body para que afecte globalmente
    document.body.setAttribute('data-bs-theme', this.darkMode ? 'dark' : 'light');
  }
}