# landing-videotronbandung

Landing page **Videotron Bandung - Teman Kita** (videotronbandung.com).

## Isi
- `site/` — halaman statis (index.html, 404.html, robots.txt, sitemap.xml, assets/)
- `nginx/default.conf` — konfigurasi nginx (HTTP->HTTPS redirect, 404 nyata, 410 legacy, cache aset)
- `docker-compose.yml` — service `web` (image nginx-unprivileged) di port 8091

## Deploy
```bash
cp .env.example .env   # sesuaikan HTTP_PORT bila perlu
docker compose up -d
docker compose ps
```

## Prasyarat image
`local/nginx-unprivileged:1.29-hardened` (atau ganti ke `nginxinc/nginx-unprivileged:1.29` di compose).

## Struktur URL
- `/` — beranda
- `/robots.txt`, `/sitemap.xml`
- path lama (WordPress: /category, /wp-admin, /feed, ...) -> `410 Gone`
- path tak dikenal -> `404` (halaman kustom)
