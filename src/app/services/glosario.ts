import { Injectable, inject, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { GlosarioItem } from '../models/glosario'; // Recuerda crear esta interfaz
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class GlosarioService {
  private http = inject(HttpClient);
  // URL de tu script PHP (ajústala a tu ruta local)
  private readonly API_URL = 'http://localhost/api/get_glosario.php';

  // State: Guardamos los datos brutos en un Signal privado
  #datos = signal<GlosarioItem[]>([]);

  // Exponemos los datos de forma pública y de solo lectura
  public datos = this.#datos.asReadonly();

  // Método para cargar los datos desde PHP
  cargarGlosario() {
    return this.http.get<GlosarioItem[]>(this.API_URL).pipe(
      tap(res => this.#datos.set(res))
    ).subscribe();
  }
}