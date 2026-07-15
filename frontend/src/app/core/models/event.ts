/**
 * These interfaces intentionally mirror `openapi/openapi.yaml` field-for-field.
 * They are hand-written for now as a placeholder — the next step is generating
 * this file automatically via `openapi-generator-cli` (see openapi/README.md)
 * so the frontend types can never silently drift from the actual API contract.
 */

export type EventCategory = 'MUSIC' | 'SPORTS' | 'THEATRE' | 'ARTS' | 'FAMILY';

export interface EventSummary {
  id: string;
  title: string;
  category: EventCategory;
  startDateTime: string;
  city: string;
  venueName?: string;
  minPrice: number;
  currency: string;
  imageUrl?: string;
}

export interface TicketTier {
  name: string;
  price: number;
  availableCount: number;
}

export interface Venue {
  id: string;
  name: string;
  address?: string;
  city: string;
  capacity: number;
  latitude?: number;
  longitude?: number;
}

export interface EventDetail extends EventSummary {
  description: string;
  endDateTime?: string;
  venue: Venue;
  ticketTiers?: TicketTier[];
}

export interface Pagination {
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}

export interface EventListResponse {
  items: EventSummary[];
  pagination: Pagination;
}

export type EventSort = 'date_asc' | 'date_desc' | 'popularity_desc' | 'price_asc';

export interface EventListParams {
  city?: string;
  category?: EventCategory;
  dateFrom?: string;
  dateTo?: string;
  page?: number;
  pageSize?: number;
  sort?: EventSort;
}
