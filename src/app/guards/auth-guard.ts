import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth';

export const authGuard = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  console.log("Estado de autenticación:", authService.estaAutenticado());

  if (authService.estaAutenticado()) {
    return true;
  } else {
    router.navigate(['/login']); // Si no está logueado, al login
    return false;
  }
};