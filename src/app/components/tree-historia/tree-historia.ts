import { Component, inject, OnInit, signal } from '@angular/core';
import { MatTreeModule } from '@angular/material/tree';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { HttpClient } from '@angular/common/http';
import { MyFlatNode } from '../../models/nodos';

@Component({
  selector: 'app-tree-historia',
  standalone: true,
  imports: [MatTreeModule, MatIconModule, MatButtonModule],
  templateUrl: './tree-historia.html',
  styleUrl: './tree-historia.css'
})
export class TreeHistoria implements OnInit {
  private http = inject(HttpClient);
  
  // Usamos un Signal para los datos del árbol
  dataSource = signal<MyFlatNode[]>([]);

  // Definimos cómo acceder a los hijos para Angular Material
  childrenAccessor = (node: MyFlatNode) => node.children ?? [];

  // Función para saber si el nodo tiene hijos (para mostrar el botón de expandir)
  hasChild = (_: number, node: MyFlatNode) => !!node.children && node.children.length > 0;

  ngOnInit() {
    this.loadData();
  }

  loadData() {
    this.http.get<MyFlatNode[]>('http://localhost/api/get_historia.php')
      .subscribe(data => {
        this.dataSource.set(this.buildTree(data));
      });
  }

  // Convierte la lista plana de PHP en un árbol jerárquico
  private buildTree(list: MyFlatNode[]): MyFlatNode[] {
    const map = new Map<number, MyFlatNode>();
    const roots: MyFlatNode[] = [];

    list.forEach(node => {
      node.children = [];
      map.set(node.id, node);
    });

    list.forEach(node => {
      if (node.parent_id !== null) {
        map.get(node.parent_id)?.children?.push(node);
      } else {
        roots.push(node);
      }
    });
    return roots;
  }
}