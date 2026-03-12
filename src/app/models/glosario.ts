export interface GlosarioItem {
  id: number;          // El ID autoincremental de MySQL
  termino: string;     // El nombre del concepto constructivo
  definicion: string;  // La descripción técnica
  categoria?: string;  // Opcional (por si algún término no tiene categoría)
  imagen_url?: string; // Opcional (la ruta que añadimos para la referencia visual)
}