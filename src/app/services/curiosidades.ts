import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Curiosidad {
  id: number;
  categoria: string;
  titulo: string;
  imageUrl: string;
  descripcion: string;
}

@Injectable({
  providedIn: 'root'
})
export class CuriosidadesService {
  private http = inject(HttpClient);
  // Cambia esto por tu URL local real
  private readonly API_URL = 'http://localhost/api/get_curiosidades.php';

  getPorCategoria(cat: string): Observable<Curiosidad[]> {
    return this.http.get<Curiosidad[]>(`${this.API_URL}?cat=${cat}`);
  }
}