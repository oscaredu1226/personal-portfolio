import {Component} from '@angular/core';
import {NavigationComponent} from '../../components/navigation/navigation';
import {Hero} from '../../components/hero/hero';
import {CodeBackground} from '../../components/code-background/code-background';
import {About} from '../../components/about/about';
import {Skills} from '../../components/skills/skills';
import {Projects} from '../../components/projects/projects';
import {Certifications} from '../../components/certifications/certifications';
import {Contact} from '../../components/contact/contact';
import {Footer} from '../../components/footer/footer';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    NavigationComponent,
    CodeBackground,
    Hero,
    About,
    Skills,
    Projects,
    Certifications,
    Contact,
    Footer,
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomeComponent {
}
