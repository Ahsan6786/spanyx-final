# SPANYX Production DNS, HTTPS & SEO Cutover Runbook

## 1. AWS Security Group Prerequisites
Verify EC2 Security Group (`sg-08bb51864371f8a08`, Account `728709252507`, Region `ap-south-1`) allows inbound traffic:
- **HTTP (TCP 80):** `0.0.0.0/0` (required for Let's Encrypt ACME challenge & HTTP->HTTPS redirect)
- **HTTPS (TCP 443):** `0.0.0.0/0`
- **SSH (TCP 22):** Restricted to your current admin IP only

## 2. Configure DNS Records
At your domain registrar for `spanyx.in`, add:
- **A record** `@` (root `spanyx.in`) → `13.200.155.107` (TTL: 300s)
- **A record** `www` (`www.spanyx.in`) → `13.200.155.107` (TTL: 300s)

Wait for propagation and confirm:
```bash
dig +short spanyx.in A
dig +short www.spanyx.in A
```
Both must return `13.200.155.107`.

## 3. Issue Let's Encrypt SSL Certificates
SSH into `13.200.155.107` and obtain certificates cleanly:
```bash
sudo certbot certonly --webroot -w /var/www/certbot -d spanyx.in -d www.spanyx.in
```
(Alternatively: `sudo certbot --nginx -d spanyx.in -d www.spanyx.in`)

## 4. Enable Final HTTPS Nginx Config (Section B)
1. Copy updated `/var/www/spanyx/deploy/nginx/spanyx.conf` to `/etc/nginx/sites-available/spanyx.conf`.
2. Comment out **Section (A) CURRENT (PRE-DNS)** and uncomment **Section (B) FINAL (POST-DNS HTTPS)**.
3. Test and reload Nginx:
```bash
sudo nginx -t && sudo systemctl reload nginx
```

## 5. Verify Redirect Chains & Security Headers
```bash
curl -I http://spanyx.in/
curl -I http://www.spanyx.in/
curl -I https://www.spanyx.in/
curl -I http://13.200.155.107/
curl -I https://spanyx.in/
```
Expected:
- `http://spanyx.in/`, `http://www.spanyx.in/`, `https://www.spanyx.in/`, and `http://13.200.155.107/` all `301` redirect to `https://spanyx.in/...`
- `https://spanyx.in/` returns `200 OK` with `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy`, `Permissions-Policy`, and `Content-Security-Policy-Report-Only`.

## 6. Enforcing Content-Security-Policy
After browsing all routes (`/`, `/xsearch`, `/what-we-create/scroll-driven-animations/demo`, `/admin/dashboard`) with zero CSP violation reports in DevTools, rename `Content-Security-Policy-Report-Only` to `Content-Security-Policy` in `spanyx.conf` and reload Nginx.

## 7. Google Search Console Submission
1. Verify `https://spanyx.in` in Google Search Console.
2. Submit `https://spanyx.in/sitemap.xml`.
3. Inspect key URLs (`/`, `/services`, `/industries`, `/xsearch`, `/contact`, `/blog`).
