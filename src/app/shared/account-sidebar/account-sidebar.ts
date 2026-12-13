import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faCalendarDays,
  faUser,
  faCartShopping,
  faRightFromBracket,
} from '@fortawesome/free-solid-svg-icons';

@Component({
  imports: [RouterLink, RouterLinkActive, FaIconComponent],
  selector: 'app-account-sidebar',
  styleUrl: './account-sidebar.scss',
  templateUrl: './account-sidebar.html',
})
export class AccountSidebar {
  // Font Awesome ikone
  protected readonly faCalendarDays = faCalendarDays;
  protected readonly faUser = faUser;
  protected readonly faCartShopping = faCartShopping;
  protected readonly faRightFromBracket = faRightFromBracket;
}
