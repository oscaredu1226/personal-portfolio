import {Component} from '@angular/core';
import {NgForOf, NgIf, NgStyle} from '@angular/common';

interface Project {
  title: string;
  description: string;
  technologies: string[];
  github: string;
  demo: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [
    NgForOf,
    NgStyle,
  ],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  projects: Project[] = [
    {
      title: 'Sistema de Detección de Intrusos',
      description:
        'Herramienta de monitoreo de red que identifica patrones sospechosos y alertas en tiempo real usando Python y Scapy.',
      technologies: ['Python', 'Scapy', 'Flask', 'SQLite'],
      github: '#',
      demo: '#',
    },
    {
      title: 'Portafolio Personal Seguro',
      description:
        'Sitio web personal con implementación de mejores prácticas de seguridad web, headers de seguridad y protección CSRF.',
      technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
      github: '#',
      demo: '#',
    },
    {
      title: 'Gestor de Contraseñas',
      description:
        'Aplicación de escritorio para almacenar contraseñas de forma segura con encriptación AES-256 y autenticación biométrica.',
      technologies: ['Python', 'PyQt5', 'Cryptography', 'SQLCipher'],
      github: '#',
      demo: '#',
    },
    {
      title: 'Scanner de Vulnerabilidades Web',
      description:
        'Script automatizado para detectar vulnerabilidades comunes en aplicaciones web (XSS, SQL Injection, CSRF).',
      technologies: ['Python', 'Requests', 'BeautifulSoup', 'Selenium'],
      github: '#',
      demo: '#',
    },
    {
      title: 'API REST Segura',
      description:
        'Backend con autenticación JWT, rate limiting, validación de datos y logging de seguridad.',
      technologies: ['Node.js', 'Express', 'MongoDB', 'JWT'],
      github: '#',
      demo: '#',
    },
    {
      title: 'Simulador de Ataques de Red',
      description:
        'Entorno educativo para practicar detección y mitigación de ataques comunes como DDoS y Man-in-the-Middle.',
      technologies: ['Python', 'Docker', 'Wireshark', 'iptables'],
      github: '#',
      demo: '#',
    },
  ];

  /** Función segura para SSR */
  openLink(url: string): void {
    if (!url) return;
    if (typeof window === 'undefined') return;
    window.open(url, '_blank');
  }

}
