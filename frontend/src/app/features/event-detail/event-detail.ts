import { ChangeDetectionStrategy, Component, effect, inject, resource } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';
import { DatePipe, CurrencyPipe } from '@angular/common';
import { toSignal } from '@angular/core/rxjs-interop';
import { map, firstValueFrom } from 'rxjs';
import { EventsService } from '../../core/services/events';

@Component({
  selector: 'app-event-detail',
  standalone: true,
  imports: [DatePipe, CurrencyPipe],
  templateUrl: './event-detail.html',
  styleUrl: './event-detail.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EventDetail {
  private readonly route = inject(ActivatedRoute);
  private readonly eventsService = inject(EventsService);
  private readonly meta = inject(Meta);
  private readonly title = inject(Title);

  private readonly eventId = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('id')!)),
    { requireSync: true },
  );

  readonly eventResource = resource({
    params: (): { id: string } => ({ id: this.eventId() }),
    loader: ({ params }) => firstValueFrom(this.eventsService.getEventById(params.id)),
  });

  constructor() {
    /**
     * This is the actual reason SSR matters for this page, not just because
     * it was a stated requirement: og:title / og:description / og:image need
     * to be present in the HTML *before* any JS runs, because link-unfurling
     * bots (Facebook, Twitter/X, WhatsApp, Slack) do not execute JavaScript.
     * A CSR-only app would ship a generic fallback card for every event page.
     */
    effect(() => {
      const event = this.eventResource.value();
      if (!event) return;

      this.title.setTitle(`${event.title} | Live Events`);
      this.meta.updateTag({ property: 'og:title', content: event.title });
      this.meta.updateTag({ property: 'og:description', content: event.description });
      if (event.imageUrl) {
        this.meta.updateTag({ property: 'og:image', content: event.imageUrl });
      }
      this.meta.updateTag({ property: 'og:type', content: 'event' });
    });
  }
}
