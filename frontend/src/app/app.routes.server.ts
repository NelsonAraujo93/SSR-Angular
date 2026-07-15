import { RenderMode, ServerRoute } from '@angular/ssr';

/**
 * Per-route rendering strategy. This is the actual point of Angular's newer
 * SSR routing config: not every route needs the same rendering trade-off.
 *
 * - `/events` (the listing): filters/sort/pagination make this fully dynamic
 *   per-request — `RenderMode.Server` renders fresh HTML on every request,
 *   which is what you want when the content genuinely depends on query params.
 *
 * - `/events/:id` (the detail page): also `Server`, because the whole reason
 *   SSR is here is so that og:title/og:description/og:image are present
 *   in the initial HTML for link-unfurling bots. Prerendering isn't viable
 *   for this route since new events are created continuously — you can't
 *   know the full set of ids at build time.
 *
 * If this were a real deployment at Fever's scale, a further optimization
 * worth documenting would be `RenderMode.Client` for post-purchase account
 * pages (no SEO benefit, so skip the server-render cost entirely), which
 * is exactly the kind of scalability trade-off worth calling out explicitly.
 */
export const serverRoutes: ServerRoute[] = [
  {
    path: 'events',
    renderMode: RenderMode.Server,
  },
  {
    path: 'events/:id',
    renderMode: RenderMode.Server,
  },
  {
    path: '**',
    renderMode: RenderMode.Prerender,
  },
];
