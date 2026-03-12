import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ContactoService } from '../../services/contacto';

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contacto.html',
  styleUrls: ['./contacto.css']
})
export class Contacto {
  contactoForm: FormGroup;
  enviando = false;
  mostrarToast = false;
  huboError = false;
  mensajeToast = '';

  constructor(private fb: FormBuilder, private contactoService: ContactoService) {
    this.contactoForm = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      mensaje: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  onSubmit() {
    if (this.contactoForm.valid) {
      this.enviando = true;
      
      this.contactoService.enviarMensaje(this.contactoForm.value).subscribe({
        next: (res) => {
          this.lanzarNotificacion('¡Mensaje enviado con éxito!', false);
          this.contactoForm.reset();
          this.enviando = false;
        },
        error: (err) => {
          this.lanzarNotificacion('Error al conectar con el servidor', true);
          this.enviando = false;
        }
      });
    }
  }

  private lanzarNotificacion(msj: string, error: boolean) {
    this.mensajeToast = msj;
    this.huboError = error;
    this.mostrarToast = true;

    // Desaparece automáticamente tras 4 segundos
    setTimeout(() => {
      this.mostrarToast = false;
    }, 4000);
  }
}