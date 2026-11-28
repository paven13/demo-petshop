# Pawfect — Neighbourhood Pet Shop

A static storefront and catalog website for **Pawfect**, built with React, TypeScript, and Vite.

**Live Demo:** https://demo-petshop-tan.vercel.app

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 8**
- **lucide-react** for vector icons
- **oxlint** for linting

## Getting Started

```bash
npm install
npm run dev
```

The dev server starts at `http://localhost:5173/`.

### Other Scripts

- `npm run build` — Type-check with `tsc -b` and build the production bundle into `dist/`
- `npm run lint` — Run `oxlint` across the codebase
- `npm run preview` — Preview the production build locally

## Store Configuration

Store details and catalog data are centralized under `src/config/`:

- `src/config/shop.ts` — Store name, tagline, WhatsApp number, phone, email, address, Google Maps embed/directions URLs, social links, and operating hours. Unconfigured fields are omitted from the UI automatically.
- `src/config/categories.ts` — Department list (`Dog Essentials`, `Cat Essentials`, `Food & Nutrition`, `Toys & Playtime`, `Grooming & Hygiene`, `Beds & Accessories`).
- `src/config/products.ts` — Featured stock items and category filters.
- `src/config/siteContent.ts` — Store standards, department offerings, and optional customer testimonials.

## Contact Form Behavior

The enquiry form in `src/components/ContactForm.tsx` does not send data to a backend server. Submitting prepares a formatted message that visitors can open directly in WhatsApp or their default email client when those channels are configured in `src/config/shop.ts`.
