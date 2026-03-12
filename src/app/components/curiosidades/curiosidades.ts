import { Component, OnInit, inject, signal } from '@angular/core';
import { CuriosidadesService, Curiosidad } from '../../services/curiosidades';
import { Carousel } from '../carousel/carousel';

@Component({
  selector: 'app-curiosidades',
  standalone: true,
  imports: [Carousel],
  template: `
    <div class="main-container">
      <h1>Curiosidades del Mundo Cele</h1>

      <section>
        <h2>🎬 Cine</h2>
        <app-carousel [items]="cine()" />
      </section>

      <section>
        <h2>📚 Literatura</h2>
        <app-carousel [items]="literatura()" />
      </section>

      <section>
        <h2>🎨 Pintura</h2>
        <app-carousel [items]="pintura()" />
      </section>

      <section>
        <h2>🎵 Música</h2>
        <app-carousel [items]="musica()" />
      </section>

      <section>
        <h2>🎮 Videojuegos</h2>
        <app-carousel [items]="videojuegos()" />
      </section>
    </div>
  `,
  styles: [`
    .main-container { padding: 20px; max-width: 1200px; margin: 0 auto; }
    section { margin-bottom: 40px; }
    h2 { border-bottom: 2px solid #eee; padding-bottom: 10px; }
  `]
})
export class Curiosidades implements OnInit {
  private service = inject(CuriosidadesService);

  // Definimos una señal por cada categoría
  cine = signal<Curiosidad[]>([]);
  literatura = signal<Curiosidad[]>([]);
  pintura = signal<Curiosidad[]>([]);
  musica = signal<Curiosidad[]>([]);
  videojuegos = signal<Curiosidad[]>([]);

  ngOnInit() {
    this.cargarTodas();
  }

  cargarTodas() {
    this.service.getPorCategoria('CINE').subscribe(data => this.cine.set(data));
    this.service.getPorCategoria('LITERATURA').subscribe(data => this.literatura.set(data));
    this.service.getPorCategoria('ARTE').subscribe(data => this.pintura.set(data));
    this.service.getPorCategoria('MUSICA').subscribe(data => this.musica.set(data));
    this.service.getPorCategoria('VIDEOJUEGOS').subscribe(data => this.videojuegos.set(data));
  }
}