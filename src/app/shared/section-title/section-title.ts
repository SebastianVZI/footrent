import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faArrowRight,
} from '@fortawesome/free-solid-svg-icons';

@Component({
  imports: [RouterLink, FaIconComponent],
  selector: 'app-section-title',
  styleUrl: './section-title.scss',
  templateUrl: './section-title.html',
})
export class SectionTitle {
  title = input('Naslov');
  link = input('Prikaži vse');

  // Font Awesome ikone
  protected readonly faArrowRight = faArrowRight;
}
