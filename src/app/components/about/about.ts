import {Component} from '@angular/core';
import {NgForOf, NgStyle, NgSwitch, NgSwitchCase} from '@angular/common';

interface Highlight {
  icon: 'code' | 'shield' | 'terminal';
  title: string;
  description: string;
}

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [
    NgForOf,
    NgStyle,
    NgSwitch,
    NgSwitchCase
  ],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {
  highlights: Highlight[] = [
    {
      icon: 'code',
      title: 'Desarrollo',
      description: 'Creando aplicaciones web modernas y funcionales',
    },
    {
      icon: 'shield',
      title: 'Seguridad',
      description: 'Protegiendo sistemas y datos con las mejores prácticas',
    },
    {
      icon: 'terminal',
      title: 'Automatización',
      description: 'Optimizando procesos mediante scripts y herramientas',
    },
  ];

}
