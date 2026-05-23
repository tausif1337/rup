# Rūp — Optional image prompts (Gemini / Imagen)

Brand: deep rose-pink `#DB2777`, deep pink `#BE185D`, blush `#FDF2F8`, ink `#171717`, halal emerald `#059669`, white. Flat vector, elegant editorial, BD cosmetics. Each asset below lists where the file goes in the project.

Shared **negative prompt** (append to all):
> No photorealism, no human faces, no 3D/bevel, no drop shadows, no gradients-heavy, no clip-art, no neon, no busy detail, no watermark, no misspelled text, no stocky look.

---

## 1. Social share image (Open Graph)
**File:** `frontend/app/opengraph-image.png` · **Size:** 1200×630
> A clean, premium social-share banner for a Bangladeshi cosmetics brand. Soft blush-to-white background `#FDF2F8`, a few minimal flat botanical/petal shapes in rose-pink `#DB2777` arranged in the right third, generous empty space on the left for a logo and headline. Elegant, airy, editorial beauty-brand aesthetic. Flat vector, balanced composition, no text.
*(Leave the left clear — overlay the "Rūp" logo + tagline in code or a design tool so text stays crisp.)*

## 2. Empty cart illustration
**File:** `frontend/public/illustrations/empty-cart.png` · **Size:** 800×800, transparent
> A simple, friendly flat-illustration of an empty shopping bag with a small rose-pink `#DB2777` petal/flower drifting into it, on a transparent background. Minimal line-and-shape style, two-tone (pink + soft gray), lots of negative space, calm and elegant. Centered, vector, no text.

## 3. No search results illustration
**File:** `frontend/public/illustrations/no-results.png` · **Size:** 800×800, transparent
> A minimal flat illustration of a magnifying glass over a small cosmetic bottle, in rose-pink `#DB2777` and soft gray on a transparent background. Clean line-and-shape vector style, gentle and friendly, centered, lots of whitespace, no text.

## 4. 404 / not-found illustration
**File:** `frontend/public/illustrations/404.png` · **Size:** 800×800, transparent
> A minimal flat illustration of a spilled lipstick or tipped-over cosmetic jar with a small pink splash, in rose-pink `#DB2777` and soft gray on a transparent background. Playful but elegant, vector line-and-shape style, centered, plenty of negative space, no text.

## 5. Hero decorative background (optional)
**File:** `frontend/public/hero-bg.png` · **Size:** 1600×900
> A soft, abstract beauty-brand background: blush `#FDF2F8` base with large out-of-focus rose-pink `#DB2777` and warm-peach soft blurred blobs in the corners, plus a few faint minimal petal outlines. Very subtle, low-contrast, calm — meant to sit behind dark text. Flat, airy, no objects, no text.

## 6. Category tiles (optional, 5×)
**Files:** `frontend/public/categories/{skincare,makeup,haircare,mens-grooming,halal-beauty}.png` · **Size:** 600×600
> A single flat-icon style illustration representing **[CATEGORY]** for a cosmetics shop — rose-pink `#DB2777` on a blush `#FDF2F8` rounded square, minimal geometric shapes, centered, generous padding, no text.
> Replace **[CATEGORY]** per file: skincare = a serum dropper bottle; makeup = a lipstick bullet; haircare = a hair-oil bottle; mens-grooming = a face-wash tube; halal-beauty = a petal with a small check/crescent.

---

### After you generate them
- Drop each file at the path shown. For transparent illustrations, ask the model for a **transparent background**.
- Tell me when they're in and I'll wire them into the empty-cart, no-results, 404, and hero spots (currently those use text/placeholder states).
