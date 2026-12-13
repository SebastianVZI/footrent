import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faFutbol,
  faHouse,
} from '@fortawesome/free-solid-svg-icons';

@Component({
  imports: [RouterLink, MatButtonModule, FaIconComponent],
  selector: 'app-not-found-page',
  styleUrl: './not-found-page.scss',
  templateUrl: './not-found-page.html',
})
export class NotFoundPage {
  // Font Awesome ikone
  protected readonly faFutbol = faFutbol;
  protected readonly faHouse = faHouse;
}
