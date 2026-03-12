import { Component, inject } from '@angular/core'; // Usamos inject para Angular 21
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {
  usuario = '';
  password = '';
  errorLogin = false;
  cargando = false;

  // Inyectamos las dependencias
  private authService = inject(AuthService);
  private router = inject(Router);
  private http = inject(HttpClient);

  onLogin() {
    this.cargando = true;
    this.errorLogin = false;

    const credentials = { usuario: this.usuario, password: this.password };
    
    // MODIFICACIÓN 1: Usamos la ruta del PROXY (sin http://localhost)
    // MODIFICACIÓN 2: Añadimos withCredentials: true para que PHP pueda crear la sesión
    this.http.post('/api/login.php', credentials, { withCredentials: true })
      .subscribe({
        next: (res: any) => {
          this.authService.login(); // Marcamos el estado local en el servicio
          this.router.navigate(['/admin-cele']); // ¡Adentro!
        },
        error: (err) => {
          console.error('Error en el login:', err);
          this.errorLogin = true;
          this.cargando = false;
        }
      });
  }
}