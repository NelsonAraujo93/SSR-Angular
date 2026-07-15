import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { of } from 'rxjs';
import { EventDetail } from './event-detail';
import { EventDetail as EventDetailModel } from '../../core/models/event';

describe('EventDetail', () => {
  let httpMock: HttpTestingController;

  const mockEvent: EventDetailModel = {
    id: 'evt-42',
    title: 'Test Festival',
    category: 'MUSIC',
    startDateTime: '2026-09-10T18:00:00Z',
    city: 'Madrid',
    minPrice: 40,
    currency: 'EUR',
    description: 'A great time.',
    venue: { id: 'v-1', name: 'Main Stage', city: 'Madrid', capacity: 5000 },
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EventDetail],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: ActivatedRoute,
          useValue: {
            paramMap: of(convertToParamMap({ id: 'evt-42' })),
          },
        },
      ],
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should create and request the event matching the route id', async () => {
    const fixture = TestBed.createComponent(EventDetail);
    fixture.detectChanges();

    const req = httpMock.expectOne('/api/v1/events/evt-42');
    req.flush(mockEvent);
    await fixture.whenStable();

    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should set the page title and og:title meta tag once the event loads', async () => {
    const fixture = TestBed.createComponent(EventDetail);
    fixture.detectChanges();

    httpMock.expectOne('/api/v1/events/evt-42').flush(mockEvent);
    await fixture.whenStable();
    fixture.detectChanges();

    expect(document.title).toContain('Test Festival');
    const ogTitle = document.querySelector('meta[property="og:title"]');
    expect(ogTitle?.getAttribute('content')).toBe('Test Festival');
  });
});
