import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faFutbol,
  faLocationDot,
  faPhone,
  faEnvelope,
} from '@fortawesome/free-solid-svg-icons';
import { faInstagram, faFacebookF, faTiktok } from '@fortawesome/free-brands-svg-icons';

@Component({
  imports: [RouterLink, FaIconComponent],
  selector: 'app-footer',
  styleUrl: './footer.scss',
  templateUrl: './footer.html',
})
export class Footer {
  // Font Awesome ikone
  protected readonly faFutbol = faFutbol;
  protected readonly faLocationDot = faLocationDot;
  protected readonly faPhone = faPhone;
  protected readonly faEnvelope = faEnvelope;
  protected readonly faInstagram = faInstagram;
  protected readonly faFacebookF = faFacebookF;
  protected readonly faTiktok = faTiktok;
}
