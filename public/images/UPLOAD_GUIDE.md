# Asset Upload Guide

Drop your files into the folders below, then update `data/site.ts` if filenames differ.

## Logos  â†’  public/images/logos/
- marshall-enterprises.svg   (main header logo)
- marshall-defense.svg       (defense card watermark)
- marshall-energy.svg        (energy card watermark)

## Defense photos  â†’  public/images/defense/
- hero.jpg   (card background, 1400x900px recommended)

## Energy photos  â†’  public/images/energy/
- hero.jpg   (card background, 1400x900px recommended)

## Shared  â†’  public/images/shared/
- og-image.jpg   (1200x630px, for social sharing)
- favicon.ico    (place directly at /public/favicon.ico)

After uploading logos, swap <LogoMark /> for <Image /> in:
- components/layout/SiteHeader.tsx
- components/sections/BusinessCard.tsx