# ADR 001: SSR host allowlisting (NG_ALLOWED_HOSTS)

## Context

Running the SSR server locally (`node dist/frontend/server/server.mjs`) and
requesting a route returned a silent fallback to client-side rendering, with
this logged server-side:

```
ERROR: Bad Request ("http://127.0.0.1:4000/events").
Header "host" with value "127.0.0.1:4000" is not allowed.
```

## Root cause

Angular's SSR request pipeline had a Server-Side Request Forgery (SSRF)
vulnerability (CVE-2026-27739, GHSA-x288-3778-4hhx): the framework
reconstructed the "base origin" used for server-side `HttpClient` calls
directly from the incoming `Host` / `X-Forwarded-Host` headers, without
validating them. Since those headers are attacker-controlled, a malicious
request could redirect the app's server-side relative API calls to an
arbitrary internal or external host — turning the SSR server into an
unintentional open proxy for internal network probing.

This was patched in `@angular/ssr` 19.2.21 / 20.3.17 / 21.1.5 / 21.2.0-rc.1
by adding strict host-header validation. As of those versions, **the `Host`
and `X-Forwarded-Host` headers must match an explicit allowlist**, or the
request falls back to CSR (and will become a hard 400 in a future major
version).

## Fix

Set the `NG_ALLOWED_HOSTS` environment variable (comma-separated, no ports,
no protocol) to the hostnames the app is legitimately served under:

```bash
export NG_ALLOWED_HOSTS="127.0.0.1,localhost"
node dist/frontend/server/server.mjs
```

In a real deployment this would be the actual production/staging hostnames,
set via the platform's environment configuration — never a wildcard (`*`),
which defeats the protection entirely and is only appropriate if Host
validation is already strictly enforced upstream by a reverse proxy/load
balancer.

## Why this is worth documenting, not just fixing

This is the kind of gap that's easy to miss entirely in a demo/practice
project (SSR "works" in the sense that `ng serve` never exercises this path),
but would surface immediately in a real deployment behind a load balancer —
exactly the kind of production-readiness detail that separates "I turned SSR
on" from "I understand what SSR does at the HTTP layer and what trusting
request headers implies for security."

## References
- https://angular.dev/best-practices/security#preventing-server-side-request-forgery-ssrf
- https://github.com/angular/angular-cli/security/advisories/GHSA-x288-3778-4hhx
