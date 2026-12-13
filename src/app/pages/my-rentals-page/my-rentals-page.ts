import { Component } from '@angular/core';
import { PageHeader } from '../../shared/page-header/page-header';
import { RentalItem } from '../../shared/rental-item/rental-item';
import { StatCard } from '../../shared/stat-card/stat-card';
import { AccountSidebar } from '../../shared/account-sidebar/account-sidebar';
import {
  faCalendarDays,
  faCircleCheck,
  faPiggyBank,
} from '@fortawesome/free-solid-svg-icons';

@Component({
  imports: [PageHeader, RentalItem, StatCard, AccountSidebar],
  selector: 'app-my-rentals-page',
  styleUrl: './my-rentals-page.scss',
  templateUrl: './my-rentals-page.html',
})
export class MyRentalsPage {
  // Font Awesome ikone (podamo jih komponenti StatCard prek [icon])
  protected readonly faCalendarDays = faCalendarDays;
  protected readonly faCircleCheck = faCircleCheck;
  protected readonly faPiggyBank = faPiggyBank;
}
