# Deployment configs — pick the one for your host

The site is a **static build**. `npm run build` produces a `dist/` folder; that
folder is what gets uploaded or deployed. There is no server-side code.

These files fix **correction C1**: `www.italyeducationconsultants.com` has an
invalid certificate, and Google currently sends some visitors there. Every www
and http request must 301 to one canonical origin:

```
https://italyeducationconsultants.com
```

> **Which host is this site on?** Nothing in the repository says — there was no
> deploy config, CI workflow or host metadata when Phase 1 was done. Pick your
> host below. If you are not sure, see "How to tell" at the bottom.

| Host | What to do |
| --- | --- |
| **cPanel / shared hosting / any Apache** | Nothing. `public/.htaccess` is already in the build and lands in the web root automatically. |
| **Vercel** | Copy `deploy/vercel.json` to the repo root as `vercel.json`. |
| **Netlify** | Copy `deploy/netlify.toml` to the repo root as `netlify.toml`. |
| **VPS with nginx** | Merge `deploy/nginx.conf` into your server block. |
| **Cloudflare Pages** | No file needed — see below. |
| **GitHub Pages** | Cannot do host-level redirects. See the warning below. |

## Cloudflare Pages / Cloudflare DNS

Create a **Redirect Rule** in the dashboard (Rules → Redirect Rules):

- **If** hostname equals `www.italyeducationconsultants.com`
- **Then** dynamic redirect to
  `concat("https://italyeducationconsultants.com", http.request.uri.path)`
- Status **301**, preserve query string **on**

Make sure "Always Use HTTPS" is also enabled under SSL/TLS → Edge Certificates.

## ⚠️ GitHub Pages

GitHub Pages cannot issue 301 redirects. If the site is hosted there, the www
certificate problem **cannot be fixed from this repository** — you would need
to put Cloudflare in front of it (free plan is enough) or move hosts. Tell the
developer before going further.

## In every case, the certificate must cover www too

A redirect only runs *after* the browser accepts the certificate. If the
certificate does not include `www`, visitors still see the security warning
first and most will leave. So:

1. Issue/reissue a certificate covering **both** `italyeducationconsultants.com`
   and `www.italyeducationconsultants.com`, **then**
2. 301 www to non-www.

Doing step 2 without step 1 does not fix what Google's visitors are seeing.

## How to tell which host you are on

Run this and look at the `server` header and any `x-vercel-*` / `x-nf-*`
(Netlify) / `cf-ray` (Cloudflare) headers:

```powershell
curl.exe -sI https://italyeducationconsultants.com
```

Or check where the domain's nameservers point in your domain registrar's panel.

## How to verify C1 is fixed

All four of these must end at `https://italyeducationconsultants.com/` with a
single `301` and no certificate warning:

```powershell
curl.exe -sIL http://italyeducationconsultants.com | Select-String "HTTP/|location:"
```

```powershell
curl.exe -sIL https://www.italyeducationconsultants.com | Select-String "HTTP/|location:"
```

```powershell
curl.exe -sIL http://www.italyeducationconsultants.com | Select-String "HTTP/|location:"
```

```powershell
curl.exe -sIL https://italyeducationconsultants.com/contact/ | Select-String "HTTP/|location:"
```

The last one must return `200` directly — the canonical URL itself must never
redirect.
