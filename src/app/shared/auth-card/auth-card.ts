import { Component, input } from '@angular/core';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faCircleCheck,
  faFutbol,
} from '@fortawesome/free-solid-svg-icons';

@Component({
  imports: [FaIconComponent],
  selector: 'app-auth-card',
  styleUrl: './auth-card.scss',
  templateUrl: './auth-card.html',
})
export class AuthCard {
  title = input('Prijava');
  subtitle = input('');

  // Font Awesome ikone
  protected readonly faCircleCheck = faCircleCheck;
  protected readonly faFutbol = faFutbol;
}
