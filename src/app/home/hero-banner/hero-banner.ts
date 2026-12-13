import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faMagnifyingGlass,
  faCircleQuestion,
} from '@fortawesome/free-solid-svg-icons';

@Component({
  imports: [RouterLink, MatButtonModule, FaIconComponent],
  selector: 'app-hero-banner',
  styleUrl: './hero-banner.scss',
  templateUrl: './hero-banner.html',
})
export class HeroBanner {
  // Font Awesome ikone
  protected readonly faMagnifyingGlass = faMagnifyingGlass;
  protected readonly faCircleQuestion = faCircleQuestion;
}
