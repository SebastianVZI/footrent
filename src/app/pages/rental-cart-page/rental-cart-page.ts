import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PageHeader } from '../../shared/page-header/page-header';
import { CartItem } from '../../shared/cart-item/cart-item';
import { MatRadioModule } from '@angular/material/radio';
import { MatButtonModule } from '@angular/material/button';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faStore,
  faTruckFast,
  faCalendarCheck,
  faArrowLeft,
  faTicket,
} from '@fortawesome/free-solid-svg-icons';

@Component({
  imports: [RouterLink, PageHeader, CartItem, MatRadioModule, MatButtonModule, FaIconComponent],
  selector: 'app-rental-cart-page',
  styleUrl: './rental-cart-page.scss',
  templateUrl: './rental-cart-page.html',
})
export class RentalCartPage {
  // Font Awesome ikone
  protected readonly faStore = faStore;
  protected readonly faTruckFast = faTruckFast;
  protected readonly faCalendarCheck = faCalendarCheck;
  protected readonly faArrowLeft = faArrowLeft;
  protected readonly faTicket = faTicket;
}
