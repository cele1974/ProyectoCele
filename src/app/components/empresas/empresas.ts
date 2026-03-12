import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmpresaService } from '../../services/empresa';
import { Empresa } from '../../models/empresa';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../services/auth';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select'; // Para el desplegable de "Tipo"

@Component({
  selector: 'app-empresas',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatCardModule, MatFormFieldModule, MatInputModule, MatIconModule, MatButtonModule, ReactiveFormsModule, MatSelectModule],
  templateUrl: './empresas.html',
  styleUrl: './empresas.css'
})
export class Empresas {
  private empresaService = inject(EmpresaService);
  public authService = inject(AuthService);
  private fb = inject(FormBuilder);


  // Signals de estado local
  filtro = signal('');
  empresaSeleccionada = signal<Empresa | null>(null);
  editando = signal(false); // Nuevo estado para controlar el modo edición

  // Formulario Reactivo
  empresaForm: FormGroup = this.fb.group({
    id: [null], // Si es null, el PHP sabrá que es una inserción
    nombre: ['', [Validators.required, Validators.minLength(3)]],
    tipo: ['Constructora', Validators.required],
    telefono: [''],
    email: ['', [Validators.email]],
    web: [''],
    especialidad: [''],
    notas: ['']
  });

  // Lista filtrada (el computed que ya tenías)
  empresasFiltradas = computed(() => {
    const term = this.filtro().toLowerCase();
    return this.empresaService.empresas().filter(e => 
      e.nombre.toLowerCase().includes(term) || 
      e.especialidad.toLowerCase().includes(term)
    );
  });
    
  // --- MÉTODOS DE ACCIÓN ---

  seleccionar(empresa: Empresa) {
    if (!this.editando()) {
      this.empresaSeleccionada.set(empresa);
    }
  }

  filtrar(event: Event) {
    const valor = (event.target as HTMLInputElement).value;
    this.filtro.set(valor);
  }

  prepararNueva() {
    this.empresaSeleccionada.set(null);
    this.empresaForm.reset({ tipo: 'Constructora' }); // Valores por defecto
    this.editando.set(true);
  }

  activarEdicion() {
    const empresa = this.empresaSeleccionada();
    if (empresa) {
      this.empresaForm.patchValue(empresa); // Cargamos los datos actuales en el form
      this.editando.set(true);
    }
  }

  cancelarEdicion() {
    this.editando.set(false);
    this.empresaForm.reset();
  }

  guardar() {
    if (this.empresaForm.valid) {
      const datosAEviar = this.empresaForm.value;
      
      this.empresaService.saveEmpresa(datosAEviar).subscribe({
        next: (res) => {
          console.log('Operación éxito:', res);
          this.empresaService.cargarEmpresas(); // Refrescamos la lista del servidor
          this.editando.set(false);
          this.empresaSeleccionada.set(null);
        },
        error: (err) => console.error('Error al guardar:', err)
      });
    }
  }
}