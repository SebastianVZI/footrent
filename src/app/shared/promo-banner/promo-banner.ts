import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-promo-banner',
  styleUrl: './promo-banner.scss',
  templateUrl: './promo-banner.html',
})
export class PromoBanner {
  title = input('Akcija');
  text = input('');
  button = input('Poglej ponudbo');
}
