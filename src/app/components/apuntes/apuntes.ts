import { Component } from '@angular/core';
import { TreeApuntes } from "../tree-apuntes/tree-apuntes";

@Component({
  selector: 'app-apuntes',
  imports: [TreeApuntes],
  templateUrl: './apuntes.html',
  styleUrl: './apuntes.css',
})
export class Apuntes {}
