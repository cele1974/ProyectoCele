import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-citas',
  imports: [],
  templateUrl: './citas.html',
  styleUrl: './citas.css',
})
export class Citas implements OnInit {

  citas: string[] = [
    'Aquel que quiera construir torres altas,\ndeberá permanecer largo tiempo en los fundamentos.',
    'No empieces la casa por el tejado.',
    'Los médicos tapan sus errores con tierra,\nlos abogados con papeles y los arquitectos aconsejan poner plantas.',
    'La mejor manera de predecir el futuro es crearlo.',
    'Tanto fue el cántaro a la fuente\nque al final se compró un piso allí.',
    'En todas las casas hay un cuadro daleao.'
  ];

  citaAleatoria: string = '';

  ngOnInit(): void {
    const indice = Math.floor(Math.random() * this.citas.length);
    this.citaAleatoria = this.citas[indice];
  }
}