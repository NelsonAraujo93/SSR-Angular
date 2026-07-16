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

 // TEMPORARY for local dev without a reverse proxy: SSR HttpClient resolves
  // relative URLs against its own origin (the Node server, :4000), not the
  // Spring Boot backend (:8080) — there's no shared origin locally to make
  // a relative URL work for both SSR and browser-side calls. In production
  // this would be same-origin via a reverse proxy; see ADR 002.
  private readonly baseUrl = 'http://localhost:8080/api/v1';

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
