import { Component } from '@angular/core';
import { PageHeader } from '../../shared/page-header/page-header';
import { MatExpansionModule } from '@angular/material/expansion';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faCircleQuestion,
  faFileContract,
} from '@fortawesome/free-solid-svg-icons';

@Component({
  imports: [PageHeader, MatExpansionModule, FaIconComponent],
  selector: 'app-faq-page',
  styleUrl: './faq-page.scss',
  templateUrl: './faq-page.html',
})
export class FaqPage {
  // Font Awesome ikone
  protected readonly faCircleQuestion = faCircleQuestion;
  protected readonly faFileContract = faFileContract;
}
