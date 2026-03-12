export interface Empresa {
  id?: number;
  nombre: string;
  tipo: 'Constructora' | 'Subcontrata' | 'Suministros' | 'Servicios Técnicos' | 'Otros';
  telefono: string;
  email: string;
  web: string;
  especialidad: string;
  notas: string;
  fecha_registro?: string;
}