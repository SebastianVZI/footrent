import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faCalendarPlus,
  faHeart,
} from '@fortawesome/free-solid-svg-icons';

@Component({
  imports: [RouterLink, MatCardModule, MatButtonModule, FaIconComponent],
  selector: 'app-product-card',
  styleUrl: './product-card.scss',
  templateUrl: './product-card.html',
})
export class ProductCard {
  name = input('Nogometna oprema');
  brand = input('FootRent');
  price = input('0,00');
  emoji = input('⚽');
  badge = input('');

  // Font Awesome ikone
  protected readonly faCalendarPlus = faCalendarPlus;
  protected readonly faHeart = faHeart;
}
