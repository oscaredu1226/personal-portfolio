import {Component} from '@angular/core';
import {NgForOf, NgStyle, NgSwitch, NgSwitchCase} from '@angular/common';

interface SkillCategory {
  icon: 'code' | 'globe' | 'shield' | 'users';
  title: string;
  skills: string[];
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [
    NgForOf,
    NgSwitchCase,
    NgSwitch,
    NgStyle
  ],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class Skills {
  skillCategories: SkillCategory[] = [
    {
      icon: 'code',
      title: 'Programación',
      skills: ['Python', 'Java', 'JavaScript', 'TypeScript', 'C++', 'SQL'],
    },
    {
      icon: 'globe',
      title: 'Desarrollo Web',
      skills: ['React', 'HTML/CSS', 'Node.js', 'Tailwind CSS', 'REST APIs', 'Git'],
    },
    {
      icon: 'shield',
      title: 'Ciberseguridad',
      skills: ['Análisis de Vulnerabilidades', 'Linux', 'Redes', 'Pentesting', 'Nmap', 'Wireshark'],
    },
    {
      icon: 'users',
      title: 'Soft Skills',
      skills: ['Resolución de Problemas', 'Trabajo en Equipo', 'Comunicación', 'Adaptabilidad', 'Curiosidad', 'Autodidacta'],
    },
  ];

}
