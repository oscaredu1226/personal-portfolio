import {Component, HostListener, Inject, PLATFORM_ID} from '@angular/core';
import {isPlatformBrowser, NgClass, NgForOf, NgIf} from '@angular/common';

interface NavLink {
  name: string;
  id: string;
}

@Component({
  selector: 'app-navigation',
  standalone: true,
  imports: [
    NgForOf,
    NgClass,
    NgIf
  ],
  templateUrl: './navigation.html',
  styleUrl: './navigation.css',
})
export class NavigationComponent {
  isScrolled = false;
  isMobileMenuOpen = false;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
  }

  /** Detecta scroll (SSR-safe) */
  @HostListener('window:scroll')
  onScroll(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    this.isScrolled = window.scrollY > 50;
  }

  /** Scroll suave (SSR-safe) */
  scrollToSection(id: string): void {
    if (!isPlatformBrowser(this.platformId)) return;

    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({behavior: 'smooth'});
      this.isMobileMenuOpen = false;
    }
  }

  navLinks: NavLink[] = [
    {name: 'Inicio', id: 'hero'},
    {name: 'Sobre mí', id: 'about'},
    {name: 'Habilidades', id: 'skills'},
    {name: 'Proyectos', id: 'projects'},
    {name: 'Certificaciones', id: 'certifications'},
    {name: 'Contacto', id: 'contact'},
  ];

  toggleMobileMenu(): void {
    this.isMobileMenuOpen = !this.isMobileMenuOpen;
  }
}
