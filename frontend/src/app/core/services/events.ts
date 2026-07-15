import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import {
  EventDetail,
  EventListParams,
  EventListResponse,
} from '../models/event';

/**
 * Thin HTTP boundary around the Events API.
 *
 * Single responsibility: translate typed method calls into HTTP requests
 * and back. No business logic, no state — that separation is what makes
 * this trivially mockable in component tests (see event-list.spec.ts).
 */
@Injectable({
  providedIn: 'root',
})
export class EventsService {
  private readonly http = inject(HttpClient);

  // In a real deployment this comes from environment config, not a literal.
  private readonly baseUrl = '/api/v1';

  listEvents(params: EventListParams = {}): Observable<EventListResponse> {
    let httpParams = new HttpParams();

    if (params.city) httpParams = httpParams.set('city', params.city);
    if (params.category) httpParams = httpParams.set('category', params.category);
    if (params.dateFrom) httpParams = httpParams.set('dateFrom', params.dateFrom);
    if (params.dateTo) httpParams = httpParams.set('dateTo', params.dateTo);
    if (params.sort) httpParams = httpParams.set('sort', params.sort);
    httpParams = httpParams.set('page', params.page ?? 0);
    httpParams = httpParams.set('pageSize', params.pageSize ?? 20);

    return this.http.get<EventListResponse>(`${this.baseUrl}/events`, {
      params: httpParams,
    });
  }

  getEventById(eventId: string): Observable<EventDetail> {
    return this.http.get<EventDetail>(`${this.baseUrl}/events/${eventId}`);
  }
}
