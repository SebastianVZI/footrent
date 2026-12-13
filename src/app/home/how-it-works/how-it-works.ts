import { Component } from '@angular/core';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faMagnifyingGlass,
  faCalendarCheck,
  faFutbol,
} from '@fortawesome/free-solid-svg-icons';

@Component({
  imports: [FaIconComponent],
  selector: 'app-how-it-works',
  styleUrl: './how-it-works.scss',
  templateUrl: './how-it-works.html',
})
export class HowItWorks {
  // Font Awesome ikone
  protected readonly faMagnifyingGlass = faMagnifyingGlass;
  protected readonly faCalendarCheck = faCalendarCheck;
  protected readonly faFutbol = faFutbol;
}
