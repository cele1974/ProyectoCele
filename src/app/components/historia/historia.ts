import { Component } from '@angular/core';
import { TreeHistoria } from "../tree-historia/tree-historia";

@Component({
  selector: 'app-historia',
  imports: [TreeHistoria],
  templateUrl: './historia.html',
  styleUrl: './historia.css',
})
export class Historia {}
