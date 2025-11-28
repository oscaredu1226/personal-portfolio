import {Component} from '@angular/core';
import {NgForOf, NgStyle} from '@angular/common';

interface Certification {
  title: string;
  platform: string;
  year: string;
  url: string;
}

@Component({
  selector: 'app-certifications',
  standalone: true,
  imports: [
    NgForOf,
    NgStyle
  ],
  templateUrl: './certifications.html',
  styleUrl: './certifications.css',
})
export class Certifications {
  certifications: Certification[] = [
    {
      title: 'Python para Hacking Ético',
      platform: 'Platzi',
      year: '2024',
      url: '#',
    },
    {
      title: 'Fundamentos de Ciberseguridad',
      platform: 'TryHackMe',
      year: '2024',
      url: '#',
    },
    {
      title: 'Pentesting Web con OWASP Top 10',
      platform: 'Udemy',
      year: '2023',
      url: '#',
    },
    {
      title: 'Linux para Hackers',
      platform: 'HackTheBox',
      year: '2023',
      url: '#',
    },
    {
      title: 'Redes y Protocolos TCP/IP',
      platform: 'Platzi',
      year: '2023',
      url: '#',
    },
  ];

}
