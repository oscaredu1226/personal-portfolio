import {Component, Inject, PLATFORM_ID} from '@angular/core';
import {isPlatformBrowser, NgForOf} from '@angular/common';

interface HeroStat {
  label: string;
  value: string;
}

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [
    NgForOf
  ],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
  }

  scrollToSection(id: string): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({behavior: 'smooth'});
    }
  }

  downloadCV(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    window.open('assets/CV.pdf', '_blank');
  }

  stats = [
    {label: 'Proyectos', value: '10+'},
    {label: 'Tecnologías', value: '15+'},
    {label: 'Certificaciones', value: '5+'},
  ];

}
