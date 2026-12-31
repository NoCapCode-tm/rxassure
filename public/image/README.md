# RxAssure Public Media Folder (`public/image/`)

Drop your real photography assets directly into this folder using the exact filenames below. Vite automatically serves every file here from `/image/<filename>` on `up.rxassure.store` / `rxassure.store` with zero code changes needed.

## Required & Optional Image Filenames

| Filename | Where Used | Recommended Size & Format | Notes |
| --- | --- | --- | --- |
| `hero-pharmacy.png` | Landing Page Hero Banner (`/`) & default social preview | `1920 × 900` px (16:9 / 21:9 landscape), PNG (`hero-pharmacy.png`) | Pharmacy counter / pharmacist consultation photo. Dark scrim overlay ensures crisp white headline contrast. |
| `workflow-showcase.png` | Workflow Features Panel (`#services`) | `1200 × 760` px (landscape), PNG (`workflow-showcase.png`) | Pharmacy exterior, counter standee, or digital storefront showcase photo. |
| `og-rxassure.png` | Optional dedicated Open Graph / Bing & Google Card | `1200 × 630` px, PNG | Optional social preview override if you want a separate graphic from `hero-pharmacy.png`. |

## Fallback Behavior
- Until you place `hero-pharmacy.png` and `workflow-showcase.png` inside `public/image/`, the landing page automatically hides the missing `<img>` cleanly on error and renders an architectural gradient panel so there are never broken image icons.
- Do **not** commit copyrighted or unverified files; keep filenames strictly lowercase with hyphens as shown above.
