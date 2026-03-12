import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Empresa } from '../models/empresa';
import { AuthService } from './auth';

@Injectable({
  providedIn: 'root'
})
export class EmpresaService {
  private http = inject(HttpClient);
  private authService = inject(AuthService);

  // URL de tu servidor PHP (ajusta la ruta según tu carpeta)
  private apiUrl = 'http://localhost/api/get_empresas.php';

  // Creamos un Signal para almacenar la lista de empresas
  #empresas = signal<Empresa[]>([]);
  
  // Exponemos el Signal como solo lectura para los componentes
  public empresas = this.#empresas.asReadonly();

  constructor() {
    this.cargarEmpresas();
  }

  // Método para obtener los datos del PHP
  cargarEmpresas() {
    this.http.get<Empresa[]>(this.apiUrl).subscribe({
      next: (data) => {
        this.#empresas.set(data);
      },
      error: (err) => {
        console.error('Error al conectar con la API:', err);
      }
    });
  }

  updateEmpresa(empresa: Empresa) {
    const url = 'http://localhost/api/update_empresa.php';
  
    // Enviamos withCredentials: true para que viaje la cookie de sesión
    return this.http.post(url, empresa, { withCredentials: true });
  }

  saveEmpresa(empresa: any) {
  // IMPORTANTE: Sin 'http://localhost', solo la ruta
  return this.http.post('/api/save_empresa.php', empresa, { withCredentials: true });
}
}