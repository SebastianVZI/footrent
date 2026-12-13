import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatMenuModule } from '@angular/material/menu';
import { MatBadgeModule } from '@angular/material/badge';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faFutbol,
  faMagnifyingGlass,
  faUser,
  faCalendarDays,
  faShieldHalved,
  faCartShopping,
  faRightToBracket,
  faUserPlus,
  faRightFromBracket,
} from '@fortawesome/free-solid-svg-icons';

@Component({
  imports: [RouterLink, RouterLinkActive, MatToolbarModule, MatMenuModule, MatBadgeModule, FaIconComponent],
  selector: 'app-header',
  styleUrl: './header.scss',
  templateUrl: './header.html',
})
export class Header {
  // Font Awesome ikone
  protected readonly faFutbol = faFutbol;
  protected readonly faMagnifyingGlass = faMagnifyingGlass;
  protected readonly faUser = faUser;
  protected readonly faCalendarDays = faCalendarDays;
  protected readonly faShieldHalved = faShieldHalved;
  protected readonly faCartShopping = faCartShopping;
  protected readonly faRightToBracket = faRightToBracket;
  protected readonly faUserPlus = faUserPlus;
  protected readonly faRightFromBracket = faRightFromBracket;
}
