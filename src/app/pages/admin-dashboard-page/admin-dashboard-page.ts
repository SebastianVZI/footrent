import { Component } from '@angular/core';
import { PageHeader } from '../../shared/page-header/page-header';
import { StatCard } from '../../shared/stat-card/stat-card';
import { StatusBadge } from '../../shared/status-badge/status-badge';
import { MatTabsModule } from '@angular/material/tabs';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import {
  faBoxesStacked,
  faCalendarDays,
  faUsers,
  faEuroSign,
  faPlus,
  faPen,
  faTrashCan,
  faCheck,
  faXmark,
  faMagnifyingGlass,
} from '@fortawesome/free-solid-svg-icons';
/** Vrstica v tabeli opreme (pozneje bo prišla iz REST API-ja). */
interface OpremaVrstica {
  id: number;
  naziv: string;
  kategorija: string;
  cena: string;
  zaloga: number;
  stanje: string;
  tip: string;
}

@Component({
  imports: [PageHeader, StatCard, StatusBadge, MatTabsModule, MatTableModule, MatButtonModule, MatFormFieldModule, MatInputModule, MatSelectModule, FaIconComponent],
  selector: 'app-admin-dashboard-page',
  styleUrl: './admin-dashboard-page.scss',
  templateUrl: './admin-dashboard-page.html',
})
export class AdminDashboardPage {
  // Statični podatki za MatTable – v nadaljnjem razvoju jih bo vrnil Node.js API
  protected readonly stolpci = ['id', 'naziv', 'kategorija', 'cena', 'zaloga', 'stanje', 'akcije'];
  protected readonly oprema: OpremaVrstica[] = [
    { id: 1, naziv: 'Speed Pro FG kopačke', kategorija: 'Kopačke', cena: '4,90 €', zaloga: 5, stanje: 'Na voljo', tip: 'green' },
    { id: 2, naziv: 'Match Ball 2027', kategorija: 'Žoge', cena: '2,50 €', zaloga: 20, stanje: 'Na voljo', tip: 'green' },
    { id: 3, naziv: 'Grip Elite rokavice', kategorija: 'Golman', cena: '3,20 €', zaloga: 1, stanje: 'Malo zaloge', tip: 'yellow' },
    { id: 4, naziv: 'Prenosni gol 3 × 2 m', kategorija: 'Trening', cena: '9,90 €', zaloga: 0, stanje: 'Izposojeno', tip: 'orange' },
    { id: 5, naziv: 'Set 10 trening dresov', kategorija: 'Dresi', cena: '12,00 €', zaloga: 3, stanje: 'Na voljo', tip: 'green' },
  ];

  // Font Awesome ikone
  protected readonly faBoxesStacked = faBoxesStacked;
  protected readonly faCalendarDays = faCalendarDays;
  protected readonly faUsers = faUsers;
  protected readonly faEuroSign = faEuroSign;
  protected readonly faPlus = faPlus;
  protected readonly faPen = faPen;
  protected readonly faTrashCan = faTrashCan;
  protected readonly faCheck = faCheck;
  protected readonly faXmark = faXmark;
  protected readonly faMagnifyingGlass = faMagnifyingGlass;
}
