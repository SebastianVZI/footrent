import { Component } from '@angular/core';
import { HeroBanner } from '../../home/hero-banner/hero-banner';
import { HowItWorks } from '../../home/how-it-works/how-it-works';
import { SectionTitle } from '../../shared/section-title/section-title';
import { CategoryCard } from '../../shared/category-card/category-card';
import { ProductCard } from '../../shared/product-card/product-card';
import { PromoBanner } from '../../shared/promo-banner/promo-banner';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faSoap,
  faEuroSign,
  faTruckFast,
  faRecycle,
} from '@fortawesome/free-solid-svg-icons';

@Component({
  imports: [HeroBanner, HowItWorks, SectionTitle, CategoryCard, ProductCard, PromoBanner, FaIconComponent],
  selector: 'app-home-page',
  styleUrl: './home-page.scss',
  templateUrl: './home-page.html',
})
export class HomePage {
  // Font Awesome ikone
  protected readonly faSoap = faSoap;
  protected readonly faEuroSign = faEuroSign;
  protected readonly faTruckFast = faTruckFast;
  protected readonly faRecycle = faRecycle;
}
