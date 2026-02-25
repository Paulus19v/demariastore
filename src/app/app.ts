import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms'; // Necesario para [(ngModel)]

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  darkMode = false; // Por defecto está light mode

  toggleDarkMode() {
    // Aplicamos el tema a todo el body para que afecte globalmente
    document.body.setAttribute('data-bs-theme', this.darkMode ? 'dark' : 'light');
  }
}