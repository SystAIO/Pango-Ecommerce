# Pango Corporate (subdomain frontend)

PrintMine-inspired landing page for the corporate merchandise subdomain. It uses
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

All brand/contact/founder copy lives in `lib/site.ts`.
The section order is in `app/page.tsx`. The two hero product cards are in
`app/components/Hero.tsx`; the T-Shirt / Hoodies image tiles are in
`app/components/CategoryTiles.tsx`.
