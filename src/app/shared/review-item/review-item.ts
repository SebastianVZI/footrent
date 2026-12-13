import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-review-item',
  styleUrl: './review-item.scss',
  templateUrl: './review-item.html',
})
export class ReviewItem {
  author = input('Uporabnik');
  stars = input('★★★★★');
  date = input('');
  text = input('');
}
