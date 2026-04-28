

# Home page reorganization, price/rating swap, category filtering

## 1. Reorder sections on home page (`src/pages/Index.tsx`)

New order:
1. Popular this week
2. Trending in Europe
3. Inspiration for future getaways
4. Travel, elevated (CTA band)
5. Why Fly With Us

## 2. Swap price ↔ rating display on `DestinationCard`

In `src/components/DestinationCard.tsx`:
- **Top-right of card** (currently shows `★ 4.92`): replace with bold **`From $699`** in Rausch red (`#FF385C` / `text-primary`).
- **Bottom price line** (currently shows `$699 flight`): replace with `★ 4.95` rating display.
- Keep duration line and dates line as-is.

## 3. Tag destinations & enable category filtering

### Data shape change (`src/pages/Index.tsx`)
Add a `categories: string[]` field to each destination entry. Merge `popular` + `trending` into a single `allDestinations` array so filtering can search across both. Tags applied:

| Destination | Categories |
|---|---|
| Paris | Cultural, City breaks, Foodie |
| Tokyo | Cultural |
| Santorini | Beach, Mountains, City breaks, Foodie, Islands |
| New York | (none — shown only when no filter) |
| Dubai | Trending |
| Sydney | Trending |
| London | Trending, City breaks |
| Venice | Trending, Cultural, City breaks, Foodie |
| Bali | Beach |
| Reykjavík | Arctic |

Bali and Reykjavík are added to the dataset (they currently appear only in the inspiration mosaic) so they can show up when their category is selected.

### Filtering behavior
- `CategoryBar` becomes a **controlled component**: lift `active` state up to `Index.tsx` via `value` + `onChange` props.
- When `active === 'Trending'` (default): render the original two sections — "Popular this week" and "Trending in Europe" — using the current curated lists. This preserves the default home page exactly as it is today.
- When the user selects any other category: hide both default sections and instead show a **single section** titled `"<Category> destinations"` containing every destination from `allDestinations` whose `categories` array includes the selected label. Inspiration mosaic, Travel-elevated CTA, and Why-Fly-With-Us remain visible below.
- **Navigating to `/` (clicking the logo or any `to="/"` link) resets the filter.** Achieved by keying the filter state on `location.pathname` + `location.key` via `useLocation()`, so a same-route navigation re-mounts/resets state back to `'Trending'`.

## 4. "Guests" → "Passengers" in search form

In `src/components/SearchPill.tsx`:
- Compact pill: change `"Add guests"` → `"Add passengers"`.
- Expanded pill: the `Passengers` label already exists; change its placeholder `"Add guests"` → `"Add passengers"`. (The label itself is already "Passengers".)

## Files changed

- `src/pages/Index.tsx` — reorder sections, add `categories` to data, merge into `allDestinations`, control `CategoryBar`, render filtered grid, reset on route navigation.
- `src/components/DestinationCard.tsx` — swap price (top-right, Rausch red, bold) and rating (bottom line) positions.
- `src/components/CategoryBar.tsx` — accept `value` + `onChange` props (controlled); keep internal default for backward compatibility.
- `src/components/SearchPill.tsx` — replace "guests" wording with "passengers" in both compact and expanded variants.

## What stays the same

- Routing, GTM tracking, color tokens, typography, footer, navbar layout, detail pages, services page, and the inspiration mosaic content.

