import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { PageHeader } from '../../shared/page-header/page-header';
import { ProductCard } from '../../shared/product-card/product-card';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSliderModule } from '@angular/material/slider';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatChipsModule } from '@angular/material/chips';
import { MatButtonModule } from '@angular/material/button';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faSliders,
  faFilter,
  faXmark,
  faChevronLeft,
  faChevronRight,
} from '@fortawesome/free-solid-svg-icons';

interface Kategorija {
  slug: string;
  ime: string;
  velikosti: string[];
}

interface Izdelek {
  ime: string;
  znamka: string;
  cena: string;
  emoji: string;
  oznaka: string;
  kategorija: string;
  zaKlube?: boolean;
  akcija?: boolean;
}

@Component({
  imports: [RouterLink, PageHeader, ProductCard, MatCheckboxModule, MatSliderModule, MatSlideToggleModule, MatFormFieldModule, MatSelectModule, MatChipsModule, MatButtonModule, FaIconComponent],
  selector: 'app-catalog-page',
  styleUrl: './catalog-page.scss',
  templateUrl: './catalog-page.html',
})
export class CatalogPage {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  // Font Awesome ikone
  protected readonly faSliders = faSliders;
  protected readonly faFilter = faFilter;
  protected readonly faXmark = faXmark;
  protected readonly faChevronLeft = faChevronLeft;
  protected readonly faChevronRight = faChevronRight;

  // Kategorije (slug se uporablja v naslovu: /katalog?kategorija=dresi)

  protected readonly kategorije: Kategorija[] = [
    { slug: 'kopacke', ime: 'Kopačke', velikosti: ['38', '39', '40', '41', '42', '43', '44', '45'] },
    { slug: 'zoge', ime: 'Žoge', velikosti: ['3', '4', '5'] },
    { slug: 'golman', ime: 'Golmanska oprema', velikosti: ['7', '8', '9', '10', '11'] },
    { slug: 'dresi', ime: 'Dresi', velikosti: ['XS', 'S', 'M', 'L', 'XL', 'XXL'] },
    { slug: 'scitniki', ime: 'Ščitniki', velikosti: ['S', 'M', 'L'] },
    { slug: 'trening', ime: 'Trening', velikosti: [] },
  ];


  // Posebni pogledi iz menija, ki niso prave kategorije
  private readonly posebni: Record<string, string> = {
    klubi: 'Oprema za klube',
    akcija: 'Akcija',
  };

  // Statični podatki (kasneje iz API-ja)
  private readonly izdelki: Izdelek[] = [
    { ime: 'Speed Pro FG kopačke', znamka: 'Nike', cena: '4,90', emoji: '👟', oznaka: 'Novo', kategorija: 'kopacke' },
    { ime: 'Predator Club kopačke', znamka: 'Adidas', cena: '4,50', emoji: '👟', oznaka: '', kategorija: 'kopacke' },
    { ime: 'Future Play TT kopačke', znamka: 'Puma', cena: '3,90', emoji: '👟', oznaka: '-20 %', kategorija: 'kopacke', akcija: true },
    { ime: 'Copa Classic SG kopačke', znamka: 'Adidas', cena: '4,20', emoji: '👟', oznaka: '', kategorija: 'kopacke' },
    { ime: 'Match Ball 2027 – velikost 5', znamka: 'Adidas', cena: '2,50', emoji: '⚽', oznaka: '', kategorija: 'zoge' },
    { ime: 'Strike trening žoga', znamka: 'Nike', cena: '1,50', emoji: '⚽', oznaka: '', kategorija: 'zoge' },
    { ime: 'Futsal Pro žoga', znamka: 'Puma', cena: '2,00', emoji: '⚽', oznaka: '-20 %', kategorija: 'zoge', akcija: true },
    { ime: 'Set 10 trening žog', znamka: 'FootRent', cena: '8,00', emoji: '⚽', oznaka: 'Za klube', kategorija: 'zoge', zaKlube: true },
    { ime: 'Grip Elite golmanske rokavice', znamka: 'Puma', cena: '3,20', emoji: '🧤', oznaka: '', kategorija: 'golman' },
    { ime: 'Keeper Pro golmanski dres', znamka: 'Adidas', cena: '3,50', emoji: '🧤', oznaka: 'Novo', kategorija: 'golman' },
    { ime: 'Padded golmanske hlače', znamka: 'Nike', cena: '2,80', emoji: '🧤', oznaka: '', kategorija: 'golman' },
    { ime: 'Set 10 trening dresov', znamka: 'FootRent', cena: '12,00', emoji: '👕', oznaka: 'Za klube', kategorija: 'dresi', zaKlube: true },
    { ime: 'Classic domači dres', znamka: 'Nike', cena: '3,00', emoji: '👕', oznaka: '', kategorija: 'dresi' },
    { ime: 'Away gostujoči dres', znamka: 'Adidas', cena: '3,00', emoji: '👕', oznaka: '-20 %', kategorija: 'dresi', akcija: true },
    { ime: 'Dry trening majica', znamka: 'Puma', cena: '2,00', emoji: '👕', oznaka: '', kategorija: 'dresi' },
    { ime: 'Shield Lite ščitniki', znamka: 'Nike', cena: '1,90', emoji: '🦵', oznaka: '', kategorija: 'scitniki' },
    { ime: 'Pro Guard ščitniki', znamka: 'Adidas', cena: '2,20', emoji: '🦵', oznaka: '', kategorija: 'scitniki' },
    { ime: 'Ščitniki za gležnje', znamka: 'Puma', cena: '1,50', emoji: '🦵', oznaka: '', kategorija: 'scitniki' },
    { ime: 'Prenosni gol 3 × 2 m', znamka: 'FootRent', cena: '9,90', emoji: '🥅', oznaka: 'Za klube', kategorija: 'trening', zaKlube: true },
    { ime: 'Set 20 stožcev', znamka: 'FootRent', cena: '3,00', emoji: '🔶', oznaka: '', kategorija: 'trening', zaKlube: true },
    { ime: 'Agility lestev 6 m', znamka: 'FootRent', cena: '2,50', emoji: '🪜', oznaka: '', kategorija: 'trening' },
    { ime: 'Set 10 markirnih majic', znamka: 'FootRent', cena: '4,00', emoji: '🦺', oznaka: '-20 %', kategorija: 'trening', akcija: true },
  ];

  // Izbrana kategorija iz naslova (prazno = vse)
  protected readonly izbrana = toSignal(
    this.route.queryParamMap.pipe(map((p) => p.get('kategorija') ?? '')),
    { initialValue: '' },
  );

  protected readonly kategorija = computed(() => this.kategorije.find((k) => k.slug === this.izbrana()));

  protected readonly naslov = computed(
    () => this.kategorija()?.ime ?? this.posebni[this.izbrana()] ?? 'Katalog opreme',
  );

  protected readonly prikazani = computed(() => {
    const izbrana = this.izbrana();
    if (izbrana === 'klubi') return this.izdelki.filter((i) => i.zaKlube);
    if (izbrana === 'akcija') return this.izdelki.filter((i) => i.akcija);
    if (this.kategorija()) return this.izdelki.filter((i) => i.kategorija === izbrana);
    return this.izdelki;
  });

  protected izberiKategorijo(slug: string, oznaceno: boolean): void {
    this.router.navigate(['/katalog'], { queryParams: oznaceno ? { kategorija: slug } : {} });
  }

  protected pocisti(): void {
    this.router.navigate(['/katalog']);
  }
}
