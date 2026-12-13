import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ProductCard } from '../../shared/product-card/product-card';
import { ReviewItem } from '../../shared/review-item/review-item';
import { SectionTitle } from '../../shared/section-title/section-title';
import { MatTabsModule } from '@angular/material/tabs';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatButtonModule } from '@angular/material/button';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faStar,
  faCalendarPlus,
  faBoxesStacked,
  faTruckFast,
  faRotateLeft,
} from '@fortawesome/free-solid-svg-icons';

@Component({
  imports: [RouterLink, ProductCard, ReviewItem, SectionTitle, MatTabsModule, MatFormFieldModule, MatInputModule, MatDatepickerModule, MatButtonModule, FaIconComponent],
  selector: 'app-product-detail-page',
  styleUrl: './product-detail-page.scss',
  templateUrl: './product-detail-page.html',
})
export class ProductDetailPage {
  // Font Awesome ikone
  protected readonly faStar = faStar;
  protected readonly faCalendarPlus = faCalendarPlus;
  protected readonly faBoxesStacked = faBoxesStacked;
  protected readonly faTruckFast = faTruckFast;
  protected readonly faRotateLeft = faRotateLeft;
}
