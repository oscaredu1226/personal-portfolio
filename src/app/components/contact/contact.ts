import {Component} from '@angular/core';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';
import {CommonModule, NgClass, NgForOf} from '@angular/common';

interface ContactLink {
  label: string;
  value: string;
  href: string;
  colorClass: string;
  type: 'email' | 'linkedin' | 'github';
}

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    FormsModule,
    NgClass,
    NgForOf,
    CommonModule
  ],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  contactLinks: ContactLink[] = [
    {
      type: 'email',
      label: 'Email',
      value: 'tu.email@ejemplo.com',
      href: 'mailto:tu.email@ejemplo.com',
      colorClass: 'text-cyber-cyan',
    },
    {
      type: 'linkedin',
      label: 'LinkedIn',
      value: '/tu-perfil',
      href: 'https://linkedin.com/in/tu-perfil',
      colorClass: 'text-blue-400',
    },
    {
      type: 'github',
      label: 'GitHub',
      value: '@tu-usuario',
      href: 'https://github.com/tu-usuario',
      colorClass: 'text-cyber-green',
    },
  ];

  email = 'tu.email@ejemplo.com';
  cvUrl = '/assets/cv.pdf'; // cambia la ruta a tu CV real

  openEmail(): void {
    window.location.href = `mailto:${this.email}?subject=Contacto%20desde%20tu%20portfolio`;
  }

  downloadCV(): void {
    window.open(this.cvUrl, '_blank');
  }

}
