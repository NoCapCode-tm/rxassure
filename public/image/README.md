# RxAssure Public Media Folder (`public/image/`)

Drop your real photography assets directly into this folder using the exact filenames below. Vite automatically serves every file here from `/image/<filename>` on `up.rxassure.store` / `rxassure.store` with zero code changes needed.

## Required & Optional Image Filenames

| Filename | Where Used | Recommended Size & Format | Notes |
| --- | --- | --- | --- |
| `hero-pharmacy.jpg` | Landing Page Hero Banner (`/`) | `1920 × 900` px (16:9 / 21:9 landscape), JPG or WebP (`< 350 KB`) | Pharmacy counter / pharmacist consultation photo. Dark scrim overlay ensures crisp white headline contrast. |
| `workflow-showcase.jpg` | Workflow Features Panel (`#services`) | `1200 × 760` px (landscape), JPG or WebP (`< 250 KB`) | Pharmacy exterior, counter standee, or digital storefront showcase photo. |
| `og-rxassure.jpg` | Social / Open Graph / Bing & Google Previews | `1200 × 630` px, JPG or PNG | Optional sharing banner for WhatsApp, LinkedIn, X, Google Discover, and Bing cards. |

## Fallback Behavior
- Until you place `hero-pharmacy.jpg` and `workflow-showcase.jpg` inside `public/image/`, the landing page automatically hides the missing `<img>` cleanly on error and renders an architectural gradient panel so there are never broken image icons.
- Do **not** commit copyrighted or unverified files; keep filenames strictly lowercase with hyphens as shown above.
