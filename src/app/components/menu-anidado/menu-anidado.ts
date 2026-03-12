import { Component } from '@angular/core';
import { MatMenuModule } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-menu-anidado',
  standalone: true,
  imports: [MatMenuModule, MatButtonModule],
  templateUrl: './menu-anidado.html',
  styleUrl: './menu-anidado.css',
})
export class MenuAnidado {}


