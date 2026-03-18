import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private isLoggedInSubject = new BehaviorSubject<boolean>(this.hasToken());
  isLoggedIn$ = this.isLoggedInSubject.asObservable();

  private readonly TOKEN_KEY = 'auth_token';
  private readonly FAKE_TOKEN = 'demaria-rosarios-2025'; // contraseña simulada

  login(username: string, password: string): boolean {
    // Simulación: cualquier usuario + contraseña fija
    if (password === 'rosarios2026') {
      // Cambia esto a una contraseña que tú y tu esposa recuerden
      localStorage.setItem(this.TOKEN_KEY, this.FAKE_TOKEN);
      this.isLoggedInSubject.next(true);
      return true;
    }
    return false;
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    this.isLoggedInSubject.next(false);
  }

  isAuthenticated(): boolean {
    const hasToken = !!localStorage.getItem(this.TOKEN_KEY);
    return hasToken;
  }
  private hasToken(): boolean {
    return !!localStorage.getItem(this.TOKEN_KEY);
  }
}
