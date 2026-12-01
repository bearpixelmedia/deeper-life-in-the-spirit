# Deeper Life in the Spirit

Marketing landing page for *Deeper Life in the Spirit: A Journey into Intimacy with God through His Word* by Pastor Dr. Daniel Page.

Primary CTA: [Amazon product page](https://www.amazon.com/Deeper-Life-Spirit-Journey-Intimacy/dp/B0HP1MQR7B)

## Stack

- Vite + React + TypeScript
- Framer Motion (subtle hero / scroll motion)
- Responsive WebP cover images served from `public/images/`

## Local development

```bash
npm install
npm run dev
```

Open the URL Vite prints (default `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

`npm run build` prerenders the homepage and writes the static site to `dist/`.

## Deploy

Any static host works:

### Vercel

```bash
npx vercel
```

Or connect this GitHub repo in the Vercel dashboard (framework preset: Vite).

Set `VITE_GA_MEASUREMENT_ID` in Production to enable GA4 page views and the `buy_on_amazon` event on the canonical domain.

### Cloudflare Pages

- Build command: `npm run build`
- Output directory: `dist`

### Netlify

- Build command: `npm run build`
- Publish directory: `dist`

## Content sources

| Field | Source |
| --- | --- |
| Title, description, ISBN, publisher, date, cover | Amazon ASIN `B0HP1MQR7B` |
| Author pastoral bio | [Crestview Baptist Church staff page](https://crestviewcanton.com/our-staff) |

Do not add invented endorsements or reviews.
