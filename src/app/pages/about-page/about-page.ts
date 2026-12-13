import { Component } from '@angular/core';
import { PageHeader } from '../../shared/page-header/page-header';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faUsers,
  faCircleInfo,
  faFileContract,
  faCircleQuestion,
} from '@fortawesome/free-solid-svg-icons';

@Component({
  imports: [PageHeader, FaIconComponent],
  selector: 'app-about-page',
  styleUrl: './about-page.scss',
  templateUrl: './about-page.html',
})
export class AboutPage {
  // Font Awesome ikone
  protected readonly faUsers = faUsers;
  protected readonly faCircleInfo = faCircleInfo;
  protected readonly faFileContract = faFileContract;
  protected readonly faCircleQuestion = faCircleQuestion;
}
