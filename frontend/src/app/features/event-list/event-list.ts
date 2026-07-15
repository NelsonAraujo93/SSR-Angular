import { ChangeDetectionStrategy, Component, inject, resource, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { EventsService } from '../../core/services/events';
import { EventCard } from '../event-card/event-card';
import { EventCategory, EventSort } from '../../core/models/event';

@Component({
  selector: 'app-event-list',
  standalone: true,
  imports: [EventCard],
  templateUrl: './event-list.html',
  styleUrl: './event-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EventList {
  private readonly eventsService = inject(EventsService);

  readonly cityFilter = signal<string | undefined>(undefined);
  readonly categoryFilter = signal<EventCategory | undefined>(undefined);
  readonly sort = signal<EventSort>('date_asc');
  readonly page = signal(0);

  /**
   * `resource()` ties an async fetch directly to reactive signal inputs:
   * whenever any signal read inside `params()` changes, the request
   * refires automatically — no manual subscribe/unsubscribe management,
   * and it plays correctly with SSR (the resource resolves server-side
   * before the response is sent, avoiding an empty-then-populated flash).
   */
  readonly eventsResource = resource({
    params: () => ({
      city: this.cityFilter(),
      category: this.categoryFilter(),
      sort: this.sort(),
      page: this.page(),
    }),
    loader: ({ params }) =>
      firstValueFrom(
        this.eventsService.listEvents({
          city: params.city,
          category: params.category,
          sort: params.sort,
          page: params.page,
          pageSize: 20,
        }),
      ),
  });

  setCity(city: string): void {
    this.cityFilter.set(city || undefined);
    this.page.set(0);
  }

  setCategory(category: EventCategory | ''): void {
    this.categoryFilter.set(category || undefined);
    this.page.set(0);
  }

  setSort(sort: EventSort): void {
    this.sort.set(sort);
  }

  nextPage(): void {
    const totalPages = this.eventsResource.value()?.pagination.totalPages ?? 1;
    this.page.update((p) => Math.min(p + 1, totalPages - 1));
  }

  previousPage(): void {
    this.page.update((p) => Math.max(p - 1, 0));
  }
}
