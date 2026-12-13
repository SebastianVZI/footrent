import { Component, input } from '@angular/core';
import { StatusBadge } from '../../shared/status-badge/status-badge';
import { MatButtonModule } from '@angular/material/button';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faCalendarDays,
  faXmark,
} from '@fortawesome/free-solid-svg-icons';

@Component({
  imports: [StatusBadge, MatButtonModule, FaIconComponent],
  selector: 'app-rental-item',
  styleUrl: './rental-item.scss',
  templateUrl: './rental-item.html',
})
export class RentalItem {
  code = input('#0000');
  status = input('V obdelavi');
  statusType = input('yellow');
  items = input('');
  dates = input('');
  price = input('0,00');
  cancellable = input(false);

  // Font Awesome ikone
  protected readonly faCalendarDays = faCalendarDays;
  protected readonly faXmark = faXmark;
}
