import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ContactoService {
  // Cambia esta URL por la ruta real de tu archivo PHP
  private readonly API_URL = 'http://localhost/api/guardar_contacto.php';

  constructor(private http: HttpClient) {}

  enviarMensaje(datos: any): Observable<any> {
    return this.http.post(this.API_URL, datos);
  }

  // Añade esto a tu ContactoService existente
  obtenerMensajes(): Observable<any[]> {
    const URL_LISTAR = 'http://localhost/api/listar_contactos.php';
    return this.http.get<any[]>(URL_LISTAR);
  }

  eliminarMensaje(id: number): Observable<any> {
    const URL_ELIMINAR = 'http://localhost/api/eliminar_contacto.php';
    return this.http.post(URL_ELIMINAR, { id });
  }
}