# Pango Corporate (subdomain frontend)

Pango-branded landing page for the corporate merchandise subdomain. It uses
the **Pango logo** and shares the retail **backend** (`127.0.0.1:4100`) — there is
no second database or API.

- Dev port: `3101`
- PM2 process: `pango-corporate-frontend`
- Intended hostname: `corporate.pangoapparels.com`

## Local

```bash
npm install
cp .env.example .env.local   # BACKEND_URL=http://127.0.0.1:4100
npm run dev                  # http://localhost:3101
npm run build
```

## Server setup (one time)

1. **DNS (BigRock, where nameservers point):** add an `A` record
   `corporate → 66.116.242.64`. Leave `@`, `www` and MX untouched.
2. **cPanel → Domains → Subdomains:** add `corporate` with document root
   `/home/pangoapparels/public_html/corporate`.
3. **Apache proxy include** (create both `std` and `ssl` paths):
   ```
   # /etc/apache2/conf.d/userdata/{std,ssl}/2_4/pangoapparels/corporate.pangoapparels.com/proxy.conf
   ProxyPass /uploads/ !
   ProxyPass /.well-known/acme-challenge/ !
   ProxyPass / http://127.0.0.1:3101/
   ProxyPassReverse / http://127.0.0.1:3101/
   ```
   Then:
   ```bash
   /usr/local/cpanel/scripts/rebuildhttpdconf
   /scripts/restartsrv_httpd
   ```
4. **AutoSSL** for the subdomain (after DNS resolves).
5. **Environment:** create `frontend-corporate/.env.local` with
   `BACKEND_URL=http://127.0.0.1:4100`.

## Authentication

The corporate app uses the same backend auth API as the retail store, but keeps
its own session cookie on `corporate.pangoapparels.com`. Pages: `/login`,
`/signup`, `/verify-email`, `/forgot-password`, `/reset-password`. **BUY NOW** in
the cart drawer sends guests to `/login?next=/checkout` and signed-in users
straight to `/checkout`. The navbar account pill shows the signed-in user and a
log-out action.

Google sign-in works from the corporate host too. The backend derives the
callback URI from the incoming host (cookie `google_oauth_site` + `app=corporate`
on the start link), so:

1. Add `https://corporate.pangoapparels.com/api/auth/google/callback` to the
   OAuth client's **Authorized redirect URIs** in Google Cloud Console.
2. Optionally set `CORPORATE_FRONTEND_URL=https://corporate.pangoapparels.com`
   in `backend/.env` (this is already the default).
3. Keep the accounts in the OAuth consent screen's **Test users** while the app
   is in Testing mode.

## Deploy

```bash
git push origin main
ssh -i C:\Users\CHAND\AppData\Local\Temp\opencode\pango_deploy_key root@server.systaio.com
cd /home/pangoapparels/pango-ecommerce
git pull --ff-only origin main
cd frontend-corporate && npm install && npm run build
cd .. && pm2 restart pango-backend pango-frontend pango-corporate-frontend && pm2 save
```

## Content

`lib/site.ts` holds the bundled fallback identity (brand, contact, founder copy).
The section order is in `app/page.tsx`. The live content comes from the shared
backend at `GET /api/corporate-config`, loaded on the server in
`lib/corporate-content.ts` with `cache: "no-store"` so admin edits appear on the
next page load. If the backend is unreachable the bundled fallback is used.

### Edit from the retail admin dashboard

**Admin → Manage Corporate** (`frontend/app/Admin-Dashboard/CorporateEditor.tsx`)
has two sections:

- **Subdomain & Content** — hostname/subdomain, display name, logo, hero copy and
  background, both CTA labels/links, contact details and footer intro. The
  "Subdomain live" switch renders a coming-soon page on the subdomain when off
  and hides the Corporate link in the retail navbar.
- **Homepage Cards (4)** — the two hero product cards (`Hero.tsx`) and the two
  large collection tiles (`CategoryTiles.tsx`). Every text field, image and link
  is editable; images can be uploaded with `POST /api/upload` (`folder=corporate`)
  or pasted as a URL. Cards are reorderable, and the on/off switch hides a card.

The backend stores this in `backend/.data/corporate-config.json` and validates
every field through `mergeCorporateConfig()` (URLs are restricted to site-relative
paths or http(s)). The retail Navbar reads the same endpoint so its Corporate
link always matches the configured hostname.

Server-side subdomain setup (DNS, cPanel subdomain, Apache proxy, AutoSSL) is
still a one-time manual step — this admin panel controls site content, not DNS.

