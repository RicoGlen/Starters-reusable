# Studio Starter

Reusable Next.js marketing-site starter for new client websites.

## Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Reuse For A New Client

1. Update brand, SEO, email, navigation, and legal labels in `src/lib/site-config.ts`.
2. Update hero, services, sectors, process, showcase, and contact copy in `src/lib/content.ts`.
3. Replace demo images, favicon, and any example assets in `public/`.
4. Adjust colors or spacing in `src/app/globals.css` if the client needs a different visual direction.

## Key Files

- `src/lib/site-config.ts` for shared site settings
- `src/lib/content.ts` for homepage copy and section data
- `src/components/site/` for modular homepage sections
- `src/components/brand/BrandLogo.tsx` for the default reusable logo component

## Notes

- The contact form is currently a front-end demo state and does not submit to a backend yet.
