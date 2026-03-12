// Añade 'signal' a la lista de imports
import { Component, OnInit, inject, signal, computed } from '@angular/core'; 
import { GlosarioService } from '../../services/glosario';

@Component({
  selector: 'app-glosario',
  standalone: true,
  templateUrl: './glosario.html',
  styleUrl: './glosario.css',
})
export class Glosario implements OnInit {
  private glosarioService = inject(GlosarioService);

  // Ahora 'signal' ya será reconocido
  filtroBusqueda = signal<string>('');
  letraSeleccionada = signal<string>('TODOS');
  abecedario = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'.split('');

  // Accedemos a los datos del servicio
  terminos = this.glosarioService.datos;

  // Lógica combinada de filtrado (Letra + Buscador)
  glosarioFiltrado = computed(() => {
    let filtrados = this.terminos(); // Obtenemos el valor del signal de datos

    // 1. Filtrar por letra
    if (this.letraSeleccionada() !== 'TODOS') {
      filtrados = filtrados.filter(item => 
        item.termino.toUpperCase().startsWith(this.letraSeleccionada())
      );
    }

    // 2. Filtrar por texto de búsqueda
    if (this.filtroBusqueda()) {
      const busqueda = this.filtroBusqueda().toLowerCase();
      filtrados = filtrados.filter(item => 
        item.termino.toLowerCase().includes(busqueda) || 
        item.definicion.toLowerCase().includes(busqueda)
      );
    }

    return filtrados;
  });

  ngOnInit() {
    this.glosarioService.cargarGlosario();
  }

  seleccionarLetra(letra: string) {
    this.letraSeleccionada.set(letra);
  }

  actualizarBusqueda(event: Event) {
    const valor = (event.target as HTMLInputElement).value;
    this.filtroBusqueda.set(valor);
  }
}