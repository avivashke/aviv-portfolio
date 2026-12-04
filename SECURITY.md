# Security Policy · מדיניות אבטחת מידע — Aviv Ashkenazi Portfolio

## Supported Versions
Only the latest `main` branch deployed to Cloudflare Workers Static Assets is maintained with security updates.

## Reporting a Vulnerability
Please report any security issues privately to:
- **Email:** `avivashke95@gmail.com`
- **Target Response SLA:** Initial acknowledgment within 72 hours.

## Implemented Controls
- Strict `Content-Security-Policy` (`script-src 'self'`, `frame-ancestors 'none'`, `object-src 'none'`) with zero inline scripts (`public/theme-init.js`).
- Full HTTP security headers (`HSTS`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`) in `public/_headers`.
- External link `rel="noopener noreferrer"` enforcement and zero `dangerouslySetInnerHTML`.
- Aligned with OWASP ASVS and the Israeli Protection of Privacy Regulations (Data Security), 5777-2017.
