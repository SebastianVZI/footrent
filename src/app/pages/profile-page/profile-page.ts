import { Component } from '@angular/core';
import { PageHeader } from '../../shared/page-header/page-header';
import { AccountSidebar } from '../../shared/account-sidebar/account-sidebar';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatButtonModule } from '@angular/material/button';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faUser,
  faEnvelope,
  faPhone,
  faLocationDot,
  faLock,
  faBell,
  faFloppyDisk,
  faKey,
  faTrashCan,
} from '@fortawesome/free-solid-svg-icons';

@Component({
  imports: [PageHeader, AccountSidebar, MatFormFieldModule, MatInputModule, MatSelectModule, MatSlideToggleModule, MatButtonModule, FaIconComponent],
  selector: 'app-profile-page',
  styleUrl: './profile-page.scss',
  templateUrl: './profile-page.html',
})
export class ProfilePage {
  // Font Awesome ikone
  protected readonly faUser = faUser;
  protected readonly faEnvelope = faEnvelope;
  protected readonly faPhone = faPhone;
  protected readonly faLocationDot = faLocationDot;
  protected readonly faLock = faLock;
  protected readonly faBell = faBell;
  protected readonly faFloppyDisk = faFloppyDisk;
  protected readonly faKey = faKey;
  protected readonly faTrashCan = faTrashCan;
}
