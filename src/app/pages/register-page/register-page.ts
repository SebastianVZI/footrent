import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthCard } from '../../shared/auth-card/auth-card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatButtonModule } from '@angular/material/button';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faEnvelope,
  faPhone,
  faLock,
  faUserPlus,
} from '@fortawesome/free-solid-svg-icons';

@Component({
  imports: [RouterLink, AuthCard, MatFormFieldModule, MatInputModule, MatCheckboxModule, MatButtonModule, FaIconComponent],
  selector: 'app-register-page',
  styleUrl: './register-page.scss',
  templateUrl: './register-page.html',
})
export class RegisterPage {
  // Font Awesome ikone
  protected readonly faEnvelope = faEnvelope;
  protected readonly faPhone = faPhone;
  protected readonly faLock = faLock;
  protected readonly faUserPlus = faUserPlus;
}
