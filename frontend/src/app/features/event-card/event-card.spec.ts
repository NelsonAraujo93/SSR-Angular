import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { EventCard } from './event-card';
import { EventSummary } from '../../core/models/event';

describe('EventCard', () => {
  const mockEvent: EventSummary = {
    id: 'evt-1',
    title: 'Test Concert',
    category: 'MUSIC',
    startDateTime: '2026-08-01T20:00:00Z',
    city: 'Valencia',
    minPrice: 25,
    currency: 'EUR',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EventCard],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(EventCard);
    fixture.componentRef.setInput('event', mockEvent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render the event title and city', () => {
    const fixture = TestBed.createComponent(EventCard);
    fixture.componentRef.setInput('event', mockEvent);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Test Concert');
    expect(compiled.textContent).toContain('Valencia');
  });

  it('should link to the event detail route by id', () => {
    const fixture = TestBed.createComponent(EventCard);
    fixture.componentRef.setInput('event', mockEvent);
    fixture.detectChanges();

    const link = (fixture.nativeElement as HTMLElement).querySelector('a');
    expect(link?.getAttribute('href')).toBe('/events/evt-1');
  });
});
