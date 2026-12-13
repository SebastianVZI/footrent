import { Component, input } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faMinus,
  faPlus,
  faTrashCan,
} from '@fortawesome/free-solid-svg-icons';

@Component({
  imports: [MatButtonModule, FaIconComponent],
  selector: 'app-cart-item',
  styleUrl: './cart-item.scss',
  templateUrl: './cart-item.html',
})
export class CartItem {
  emoji = input('⚽');
  name = input('Oprema');
  details = input('');
  price = input('0,00');

  // Font Awesome ikone
  protected readonly faMinus = faMinus;
  protected readonly faPlus = faPlus;
  protected readonly faTrashCan = faTrashCan;
}
