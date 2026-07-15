import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { vi } from 'vitest';
import { of } from 'rxjs';
import { EventList } from './event-list';
import { EventsService } from '../../core/services/events';
import { EventListParams, EventListResponse } from '../../core/models/event';

describe('EventList', () => {
  const emptyResponse: EventListResponse = {
    items: [],
    pagination: { page: 0, pageSize: 20, totalItems: 0, totalPages: 0 },
  };

  /**
   * The component's job is to translate signal state into a request and
   * render the result — not to own HTTP transport. Mocking EventsService
   * (rather than going through HttpClientTesting here) keeps this test
   * focused on that boundary and avoids coupling it to the resource API's
   * internal request-scheduling timing. HTTP-level behavior is already
   * covered directly in events.spec.ts.
   */
  function setup(listEventsImpl: (params: EventListParams) => ReturnType<EventsService['listEvents']> = () => of(emptyResponse)) {
    const eventsServiceMock = {
      listEvents: vi.fn(listEventsImpl),
    };

    TestBed.configureTestingModule({
      imports: [EventList],
      providers: [
        provideRouter([]),
        { provide: EventsService, useValue: eventsServiceMock },
      ],
    });

    const fixture = TestBed.createComponent(EventList);
    return { fixture, eventsServiceMock };
  }

  it('should create and request events on init', async () => {
    const { fixture, eventsServiceMock } = setup();
    fixture.detectChanges();
    await fixture.whenStable();

    expect(fixture.componentInstance).toBeTruthy();
    expect(eventsServiceMock.listEvents).toHaveBeenCalled();
  });

  it('should show the empty state when no events are returned', async () => {
    const { fixture } = setup();
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('No events match these filters');
  });

  it('should reset to page 0 when the city filter changes', async () => {
    const { fixture, eventsServiceMock } = setup();
    fixture.detectChanges();
    await fixture.whenStable();

    fixture.componentInstance.page.set(3);
    fixture.componentInstance.setCity('Madrid');

    expect(fixture.componentInstance.page()).toBe(0);
    expect(fixture.componentInstance.cityFilter()).toBe('Madrid');

    fixture.detectChanges();
    await fixture.whenStable();

    const lastCall = eventsServiceMock.listEvents.mock.lastCall?.[0];
    expect(lastCall).toMatchObject({ city: 'Madrid', page: 0 });
  });

  // Error-state UI (role="alert" rendering on a failed request) is covered
  // in the Playwright e2e suite instead of here. Simulating an async
  // rejection through resource()'s internal loader scheduling in a unit
  // test fights framework timing more than it tests real behavior —
  // an e2e test against an actual failing endpoint is more honest.
});
