export interface MyFlatNode {
  id: number;
  nombre: string;
  parent_id: number | null;
  children?: MyFlatNode[]; // Aquí guardaremos los hijos tras procesarlos
  // Campos extra según la tabla
  contenido?: string; 
  descripcion_epoca?: string;
}