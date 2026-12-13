import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faEnvelope,
  faPaperPlane,
} from '@fortawesome/free-solid-svg-icons';

@Component({
  imports: [MatButtonModule, FaIconComponent],
  selector: 'app-newsletter',
  styleUrl: './newsletter.scss',
  templateUrl: './newsletter.html',
})
export class Newsletter {
  // Font Awesome ikone
  protected readonly faEnvelope = faEnvelope;
  protected readonly faPaperPlane = faPaperPlane;
}
