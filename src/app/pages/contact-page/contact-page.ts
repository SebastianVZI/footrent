import { Component } from '@angular/core';
import { PageHeader } from '../../shared/page-header/page-header';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faLocationDot,
  faPhone,
  faEnvelope,
  faClock,
  faPaperPlane,
  faUser,
} from '@fortawesome/free-solid-svg-icons';

@Component({
  imports: [PageHeader, MatFormFieldModule, MatInputModule, MatSelectModule, MatButtonModule, FaIconComponent],
  selector: 'app-contact-page',
  styleUrl: './contact-page.scss',
  templateUrl: './contact-page.html',
})
export class ContactPage {
  // Font Awesome ikone
  protected readonly faLocationDot = faLocationDot;
  protected readonly faPhone = faPhone;
  protected readonly faEnvelope = faEnvelope;
  protected readonly faClock = faClock;
  protected readonly faPaperPlane = faPaperPlane;
  protected readonly faUser = faUser;
}
