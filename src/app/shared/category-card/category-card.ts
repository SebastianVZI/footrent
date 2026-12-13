import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-category-card',
  styleUrl: './category-card.scss',
  templateUrl: './category-card.html',
})
export class CategoryCard {
  title = input('Kategorija');
  emoji = input('⚽');
  slug = input(''); // npr. 'dresi' → /katalog?kategorija=dresi
}
