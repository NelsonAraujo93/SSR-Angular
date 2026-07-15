import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'events',
    pathMatch: 'full',
  },
  {
    path: 'events',
    loadComponent: () =>
      import('./features/event-list/event-list').then((m) => m.EventList),
    title: 'Live Events',
  },
  {
    path: 'events/:id',
    loadComponent: () =>
      import('./features/event-detail/event-detail').then((m) => m.EventDetail),
    // No static `title` here — EventDetail sets it dynamically once the
    // event loads, since the title depends on fetched data.
  },
];
