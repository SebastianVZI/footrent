import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-status-badge',
  styleUrl: './status-badge.scss',
  templateUrl: './status-badge.html',
})
export class StatusBadge {
  /** besedilo značke */
  text = input('Status');
  /** green | yellow | grey | orange */
  type = input('green');
}
