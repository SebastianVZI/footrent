import { Component, input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faChartColumn,
} from '@fortawesome/free-solid-svg-icons';
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core';

@Component({
  imports: [MatCardModule, FaIconComponent],
  selector: 'app-stat-card',
  styleUrl: './stat-card.scss',
  templateUrl: './stat-card.html',
})
export class StatCard {
  /** Font Awesome ikona, ki jo poda nadrejena komponenta */
  icon = input<IconDefinition>(faChartColumn);
  value = input('0');
  label = input('Statistika');

  // Font Awesome ikone
  protected readonly faChartColumn = faChartColumn;
}
