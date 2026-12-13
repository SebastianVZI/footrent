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
  faLock,
  faRightToBracket,
} from '@fortawesome/free-solid-svg-icons';

@Component({
  imports: [RouterLink, AuthCard, MatFormFieldModule, MatInputModule, MatCheckboxModule, MatButtonModule, FaIconComponent],
  selector: 'app-login-page',
  styleUrl: './login-page.scss',
  templateUrl: './login-page.html',
})
export class LoginPage {
  // Font Awesome ikone
  protected readonly faEnvelope = faEnvelope;
  protected readonly faLock = faLock;
  protected readonly faRightToBracket = faRightToBracket;
}
