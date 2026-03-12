import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // 1. Declaramos la propiedad que te falta
  private loggedIn = false;

  // 2. Método login sin argumentos (porque el componente hace el POST)
  login() {
    this.loggedIn = true;
    sessionStorage.setItem('cele_session', 'true');
  }

  logout() {
    this.loggedIn = false;
    sessionStorage.removeItem('cele_session');
  }

  estaAutenticado(): boolean {
    // Si no está en memoria, miramos en el storage del navegador
    if (!this.loggedIn) {
      this.loggedIn = sessionStorage.getItem('cele_session') === 'true';
    }
    return this.loggedIn;
  }
}