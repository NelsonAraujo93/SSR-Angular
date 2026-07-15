import { TestBed } from '@angular/core/testing';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';
import { EventsService } from './events';
import { EventDetail, EventListResponse } from '../models/event';

describe('EventsService', () => {
  let service: EventsService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(EventsService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    // Fails the test loudly if a component left an unexpected request hanging —
    // catches leaked subscriptions instead of letting them pass silently.
    httpMock.verify();
  });

  it('should request events with default pagination when no params given', () => {
    service.listEvents().subscribe();

    const req = httpMock.expectOne(
      (r) => r.url === '/api/v1/events' && r.params.get('page') === '0' && r.params.get('pageSize') === '20',
    );
    expect(req.request.method).toBe('GET');
    req.flush({ items: [], pagination: { page: 0, pageSize: 20, totalItems: 0, totalPages: 0 } } as EventListResponse);
  });

  it('should only include filter params that were actually provided', () => {
    service.listEvents({ city: 'Valencia' }).subscribe();

    const req = httpMock.expectOne((r) => r.url === '/api/v1/events');
    expect(req.request.params.get('city')).toBe('Valencia');
    expect(req.request.params.has('category')).toBe(false);
    req.flush({ items: [], pagination: { page: 0, pageSize: 20, totalItems: 0, totalPages: 0 } });
  });

  it('should fetch a single event by id', () => {
    const mockEvent = { id: 'abc-123', title: 'Test Event' } as EventDetail;

    service.getEventById('abc-123').subscribe((event) => {
      expect(event.title).toBe('Test Event');
    });

    const req = httpMock.expectOne('/api/v1/events/abc-123');
    expect(req.request.method).toBe('GET');
    req.flush(mockEvent);
  });

  it('should propagate HTTP errors to the caller rather than swallowing them', () => {
    service.getEventById('missing-id').subscribe({
      next: () => {
        throw new Error('expected an error, got a success response');
      },
      error: (err) => expect(err.status).toBe(404),
    });

    const req = httpMock.expectOne('/api/v1/events/missing-id');
    req.flush('Not found', { status: 404, statusText: 'Not Found' });
  });
});
