# Live Events Platform — Practice Project

A scoped-down, SSR-first events discovery platform, built as targeted practice for
a Senior Angular Frontend Engineer technical assessment. Every design choice below
maps to a specific requirement rather than being generically "impressive."

## Why this project exists

Built to close specific, identified gaps ahead of a technical assessment:
Angular SSR in production, API-first development with OpenAPI, testing rigor,
and scalability/performance judgment under load.

## Stack

| Layer | Tech | Notes |
|---|---|---|
| API contract | OpenAPI 3.0.3 | Source of truth, written first — see `openapi/` |
| Frontend | Angular 21, SSR, standalone components, signals | `frontend/` |
| Backend | Java, Spring Boot | `backend/`, implements the OpenAPI contract |
| E2E | Playwright | Includes a raw-SSR-HTML check, not just hydrated DOM |
| Load testing | k6 | Verifies behavior under concurrent load |

## Structure

```
.
├── openapi/           # API contract — the source of truth, written first
├── frontend/           # Angular 21 SSR app
├── backend/            # Spring Boot implementation of the OpenAPI contract
├── e2e/                # Playwright tests (incl. SSR rendering verification)
├── load-tests/         # k6 scripts for concurrency/performance checks
└── docs/               # Architecture decisions and trade-off write-ups
```

## Branching strategy

Gitflow: `main` (stable) + `dev` (integration) + `feature/*` branches, merged via PR.
Commits follow [Conventional Commits](https://www.conventionalcommits.org/).

## Build phases

1. **API contract first** — `openapi/openapi.yaml`, generates both the Angular
   client and Spring DTOs/interfaces so frontend and backend can't drift apart.
2. **Angular 21 SSR app** — standalone components, signals, dynamic meta tags
   per event (social sharing, SEO — the actual reason SSR matters for a
   ticketing product, not just "because it was asked for").
3. **Testing** — unit tests built around SOLID/DI so services are genuinely
   testable, plus Playwright e2e including a raw-HTML SSR verification test.
4. **Scale & performance** — k6 load test against API and SSR endpoints,
   Core Web Vitals pass, one documented caching/scalability decision.

See `docs/decisions/` for write-ups on each non-trivial trade-off as they're made.
