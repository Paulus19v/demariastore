import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormsModule, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class AppComponent {
  darkMode = false; // Por defecto está light mode

  toggleDarkMode() {
    // Aplicamos el tema a todo el body para que afecte globalmente
    document.body.setAttribute('data-bs-theme', this.darkMode ? 'dark' : 'light');
  }
}
