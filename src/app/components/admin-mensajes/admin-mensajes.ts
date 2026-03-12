import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ContactoService } from '../../services/contacto';
import { AuthService } from '../../services/auth';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-mensajes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-mensajes.html',
  styleUrls: ['./admin-mensajes.css']
})
export class AdminMensajes implements OnInit {
  mensajes: any[] = [];
  filtroTexto: string = '';
  cargando = true;

  constructor(
    private contactoService: ContactoService,
    private authService: AuthService, // <--- Inyectamos el servicio de auth
    private router: Router            // <--- Inyectamos el router para redirigir
  ) {}

  ngOnInit() {
    this.cargarMensajes();
  }

  cargarMensajes() {
    this.contactoService.obtenerMensajes().subscribe({
      next: (data) => {
        this.mensajes = data;
        this.cargando = false;
      },
      error: (err) => console.error(err)
    });
  }

  // Esta función devolverá los mensajes que coincidan con la búsqueda
  get mensajesFiltrados() {
    return this.mensajes.filter(m => 
      m.nombre.toLowerCase().includes(this.filtroTexto.toLowerCase()) ||
      m.email.toLowerCase().includes(this.filtroTexto.toLowerCase()) ||
      m.mensaje.toLowerCase().includes(this.filtroTexto.toLowerCase())
    );
  }
  
  eliminar(id: number) {
   if (confirm('¿Estás seguro de que quieres borrar este mensaje de ProyectoCele?')) {
    this.contactoService.eliminarMensaje(id).subscribe({
      next: (res) => {
        // Filtramos la lista local para que el mensaje desaparezca de la vista sin recargar
        this.mensajes = this.mensajes.filter(m => m.id !== id);
        console.log('Mensaje eliminado correctamente');
      },
      error: (err) => alert('Error al intentar eliminar el mensaje')
    });
  }
}

  salir() {
    this.authService.logout();        // Borra el sessionStorage
    this.router.navigate(['/login']); // Nos manda de patitas a la calle (al login)
  }
}
