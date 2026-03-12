import { Component } from '@angular/core';
import { MatMenuModule, } from '@angular/material/menu';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-exit',
  imports: [MatButtonModule, MatMenuModule],
  templateUrl: './exit.html',
  styleUrl: './exit.css',
})
export class Exit {
    goToUrl(url: string): void {
    // _blank abre pestaña nueva, _self en la misma
    window.open(url, '_self');
  }
}