import { Component, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-sandgame',
  standalone: true,
  templateUrl: './sand-game.component.html',
  styleUrls: ['./sand-game.component.css']
})
export class SandGameComponent implements AfterViewInit {
  ngAfterViewInit(): void {
    // Script yüklenmesini sağla
    const script = document.createElement('script');
    script.src = 'assets/js/sand-game.js';
    script.async = false;
    document.body.appendChild(script);
  }
}
