# Marshall Enterprises — Asset Upload Guide

This folder is where you drop all your brand assets.
After uploading, update the paths in `data/site.ts` if you change filenames.

---

## 📁 Folder structure

```
public/
├── images/
│   ├── logos/
│   │   ├── marshall-enterprises.svg     ← Main ME logo (header)
│   │   ├── marshall-enterprises.png     ← PNG fallback if needed
│   │   ├── marshall-defense.svg         ← Defense logo (card watermark)
│   │   ├── marshall-defense.png
│   │   ├── marshall-energy.svg          ← Energy logo (card watermark)
│   │   └── marshall-energy.png
│   │
│   ├── defense/
│   │   ├── hero.jpg                     ← Defense card background photo
│   │   ├── hero-mobile.jpg              ← Optional mobile-optimised version
│   │   └── (more photos for future Defense page gallery)
│   │
│   ├── energy/
│   │   ├── hero.jpg                     ← Energy card background photo
│   │   ├── hero-mobile.jpg
│   │   └── (more photos for future Energy page gallery)
│   │
│   └── shared/
│       ├── og-image.jpg                 ← 1200×630 Open Graph / social share image
│       └── favicon.ico                  ← Upload as /public/favicon.ico
│
├── fonts/                               ← Drop any custom/licensed fonts here (.woff2)
└── icons/                               ← SVG icons, favicons, apple-touch-icon etc.
```

---

## ✅ Recommended image specs

| Asset | Format | Size | Notes |
|---|---|---|---|
| ME header logo | SVG | — | Vector preferred |
| Defense/Energy logos | SVG or PNG | 200×200px min | Used as card watermark |
| Hero card photo | JPG | 1400×900px | Background-cover, keep subject low |
| OG image | JPG | 1200×630px | Required for social sharing |
| Favicon | ICO + PNG | 32px + 180px | Place at `/public/favicon.ico` |

---

## 🔄 After uploading logos

Open `data/site.ts` and update the `logo` field for each business:

```ts
// Before
logo: "/images/logos/marshall-defense.svg",

// After upload — no change needed if filename matches!
// If you used a different name, update it here:
logo: "/images/logos/your-actual-filename.svg",
```

Then open `components/layout/SiteHeader.tsx` and swap the `<LogoMark>` placeholder:

```tsx
// Replace this:
<LogoMark size={48} />

// With this:
<Image
  src="/images/logos/marshall-enterprises.svg"
  alt="Marshall Enterprises"
  width={48}
  height={48}
  priority
/>
```

Do the same swap inside `components/sections/BusinessCard.tsx` for the card watermark logos.

---

## 🔄 After uploading hero photos

Open `data/site.ts` and confirm the `heroImage` paths match your filenames:

```ts
heroImage: "/images/defense/hero.jpg",   // defense card background
heroImage: "/images/energy/hero.jpg",    // energy card background
```

The cards will automatically use them — no other changes needed.
