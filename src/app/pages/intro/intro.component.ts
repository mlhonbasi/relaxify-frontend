import { Component, OnInit, AfterViewInit } from '@angular/core';
import { ButtonModule } from 'primeng/button';

import AOS from 'aos';
import 'aos/dist/aos.css';
import {RouterModule} from '@angular/router';

declare var particlesJS: any;

@Component({
  selector: 'app-intro',
  standalone: true,
  imports: [RouterModule, ButtonModule],
  templateUrl: './intro.component.html',
  styleUrls: ['./intro.component.css']
})
export class IntroComponent implements OnInit, AfterViewInit {

  ngOnInit(): void {
    // AOS Başlatma
    AOS.init({
      duration: 1200,
      startEvent: 'DOMContentLoaded',
      once: true,
    });
  }

  ngAfterViewInit(): void {
    // Particles başlatma
    particlesJS('particles-js', {
      "particles": {
        "number": {
          "value": 50,
          "density": {
            "enable": true,
            "value_area": 800
          }
        },
        "color": { "value": "#3498DB" },
        "shape": { "type": "circle", "stroke": { "width": 0, "color": "#3498DB" }, "polygon": { "nb_sides": 5 } },
        "opacity": { "value": 0.5, "random": true, "anim": { "enable": false } },
        "size": { "value": 5, "random": true, "anim": { "enable": false } },
        "line_linked": { "enable": false },
        "move": { "enable": true, "speed": 2, "direction": "none", "random": false, "straight": false, "out_mode": "out", "bounce": false, "attract": { "enable": false } }
      },
      "interactivity": {
        "detect_on": "canvas",
        "events": {
          "onhover": { "enable": true, "mode": "repulse" },
          "onclick": { "enable": true, "mode": "push" },
          "resize": true
        },
        "modes": {
          "repulse": { "distance": 100, "duration": 0.4 },
          "push": { "particles_nb": 4 }
        }
      },
      "retina_detect": true
    });
    AOS.refresh();
  }

  toggleDarkMode(): void {
    const introPage = document.querySelector('.intro-page') as HTMLElement;
    introPage.classList.toggle('dark-mode');

    const toggleButton = document.querySelector('.toggle-dark-mode') as HTMLElement;
    toggleButton.textContent = introPage.classList.contains('dark-mode') ? '☀️' : '🌙';
  }

}
