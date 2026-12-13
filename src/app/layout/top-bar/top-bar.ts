import { Component } from '@angular/core';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faTruckFast,
  faCalendarCheck,
  faRotateLeft,
} from '@fortawesome/free-solid-svg-icons';

@Component({
  imports: [FaIconComponent],
  selector: 'app-top-bar',
  styleUrl: './top-bar.scss',
  templateUrl: './top-bar.html',
})
export class TopBar {
  // Font Awesome ikone
  protected readonly faTruckFast = faTruckFast;
  protected readonly faCalendarCheck = faCalendarCheck;
  protected readonly faRotateLeft = faRotateLeft;
}
