# Marshall Enterprises — Website

Next.js 14 + Tailwind CSS website for Marshall Enterprises,
linking to Marshall Defense and Marshall Energy.

---

## 🚀 Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 📁 Project structure

```
marshall-enterprises/
│
├── app/                        # Next.js App Router pages
│   ├── layout.tsx              # Root layout (fonts, global CSS)
│   ├── page.tsx                # Homepage — 100vw × 100vh landing
│   ├── defense/page.tsx        # Marshall Defense page
│   ├── energy/page.tsx         # Marshall Energy page
│   ├── about/page.tsx          # About page
│   └── contact/page.tsx        # Contact page
│
├── components/
│   ├── ui/                     # Atomic, reusable UI pieces
│   │   └── LogoMark.tsx        # ME circular SVG logo
│   ├── layout/                 # Page-level structure
│   │   ├── SiteHeader.tsx      # Shared header
│   │   └── SiteFooter.tsx      # Shared footer
│   ├── sections/               # Full-width page sections
│   │   └── BusinessCard.tsx    # Defense / Energy landing card
│   ├── defense/                # Components only used on Defense pages
│   └── energy/                 # Components only used on Energy pages
│
├── data/
│   └── site.ts                 # ★ ALL CONTENT LIVES HERE — edit this first
│
├── types/
│   └── index.ts                # Shared TypeScript types
│
├── lib/
│   └── utils.ts                # Utility functions (cn, etc.)
│
├── hooks/                      # Custom React hooks (add as needed)
│
├── styles/
│   └── globals.css             # Global CSS + Tailwind directives
│
├── public/
│   ├── images/
│   │   ├── UPLOAD_GUIDE.md     # ★ READ THIS before uploading assets
│   │   ├── logos/              # ME, Defense, Energy logos
│   │   ├── defense/            # Defense photos
│   │   ├── energy/             # Energy photos
│   │   └── shared/             # OG image, favicon, etc.
│   ├── fonts/                  # Custom web fonts (.woff2)
│   └── icons/                  # SVG icons, favicons
│
├── tailwind.config.ts          # Brand colors, fonts, animations
├── next.config.js
├── tsconfig.json
└── package.json
```

---

## ✏️ Making content changes

**Almost all content (names, descriptions, links, image paths) lives in one file:**

```
data/site.ts
```

Edit that file first. Components read from it automatically.

---

## 🖼️ Adding your photos & logos

See `public/images/UPLOAD_GUIDE.md` for exact filenames, sizes, and swap instructions.

---

## ➕ Adding a new page

1. Create `app/your-page/page.tsx`
2. Add a `NavLink` entry in `data/site.ts` → `NAV_LINKS`
3. Build your sections in `components/sections/`

---

## 🎨 Changing brand colors

Open `tailwind.config.ts` and update the `colors.defense` or `colors.energy` values.
The CSS variables in `styles/globals.css` (`:root`) must also be updated to match.

---

## 🛠️ Tech stack

| Tool | Version | Purpose |
|---|---|---|
| Next.js | 14 | Framework, App Router |
| React | 18 | UI |
| Tailwind CSS | 3.4 | Styling |
| TypeScript | 5 | Type safety |
