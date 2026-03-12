import { Component, input, viewChild, ElementRef, signal } from '@angular/core';

// Definimos una interfaz sencilla para los datos
export interface CarouselItem {
  id: number;
  categoria: string;
  titulo: string;
  imageUrl: string;
  descripcion: string;
}

@Component({
  selector: 'app-carousel',
  standalone: true,
  templateUrl: './carousel.html',
  styleUrls: ['./carousel.css']
})
export class Carousel {
  // Recibimos la lista de items como un Signal Input
  items = input.required<any[]>();
  
  // Accedemos al contenedor mediante la referencia #carousel del HTML
  carouselRef = viewChild<ElementRef<HTMLElement>>('carousel');

  // Signals para controlar la visibilidad
  showLeftBtn = signal(false);
  showRightBtn = signal(true);

  checkScroll(el: HTMLElement) {
    // Tolerancia de 5px para navegadores que redondean decimales
    const margin = 5;
    
    // Si el scroll de la izquierda es casi 0, ocultamos flecha izquierda
    this.showLeftBtn.set(el.scrollLeft > margin);

    // Si la suma del scroll + el ancho visible es igual al ancho total, ocultamos derecha
    const isAtEnd = el.scrollLeft + el.offsetWidth >= el.scrollWidth - margin;
    this.showRightBtn.set(!isAtEnd);
  }
  
  scroll(el: HTMLElement, direction: number) {
    // Calculamos cuánto scroll hacer (el ancho visible del contenedor)
    const scrollAmount = el.offsetWidth * 0.8; 
    el.scrollBy({
      left: scrollAmount * direction,
      behavior: 'smooth'
    });
  }
}
