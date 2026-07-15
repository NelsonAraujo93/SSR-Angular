import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe, CurrencyPipe } from '@angular/common';
import { EventSummary } from '../../core/models/event';

@Component({
  selector: 'app-event-card',
  standalone: true,
  imports: [RouterLink, DatePipe, CurrencyPipe],
  templateUrl: './event-card.html',
  styleUrl: './event-card.scss',
  // OnPush is the default assumption for signal-input components: since
  // `event` is a signal, Angular only re-renders when its value actually
  // changes — no manual change-detection wiring needed.
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EventCard {
  event = input.required<EventSummary>();
}
