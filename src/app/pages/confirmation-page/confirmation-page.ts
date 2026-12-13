import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StatusBadge } from '../../shared/status-badge/status-badge';
import { MatButtonModule } from '@angular/material/button';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faCircleCheck,
  faCalendarDays,
  faArrowLeft,
} from '@fortawesome/free-solid-svg-icons';

@Component({
  imports: [RouterLink, StatusBadge, MatButtonModule, FaIconComponent],
  selector: 'app-confirmation-page',
  styleUrl: './confirmation-page.scss',
  templateUrl: './confirmation-page.html',
})
export class ConfirmationPage {
  // Font Awesome ikone
  protected readonly faCircleCheck = faCircleCheck;
  protected readonly faCalendarDays = faCalendarDays;
  protected readonly faArrowLeft = faArrowLeft;
}
