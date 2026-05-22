# AirBed — Design & Development Specification

> A short-term rental marketplace built with **TypeScript** and **Tailwind CSS**, styled as a living **Piet Mondrian painting**.

---

## 🎨 Design System: The Mondrian Aesthetic

### Concept
Every screen is a Mondrian grid. Thick **black borders** divide the canvas into bold rectangular regions filled with the iconic primary palette. Content lives *inside* the cells of the painting — the UI **is** the art.

### Color Palette
| Token | Hex | Role |
|---|---|---|
| `mondrian-red` | `#D32F2F` | Primary CTA, active states, price badges |
| `mondrian-blue` | `#1565C0` | Navigation, headers, links |
| `mondrian-yellow` | `#FDD835` | Highlights, hero accents, hover states |
| `mondrian-white` | `#FAFAFA` | Card backgrounds, body copy areas |
| `mondrian-black` | `#111111` | Grid lines (borders), text |

### Grid Lines
- All major layout dividers use `border-4 border-black` (≥ 4px solid black)
- Internal card borders use `border-2 border-black`
- No rounded corners — ever. `rounded-none` globally.

### Typography
| Use | Font | Tailwind Class |
|---|---|---|
| Wordmark / Hero | **Bebas Neue** (Google Fonts) | `font-display` |
| Headings | **Anton** | `font-heading` |
| Body / Labels | **IBM Plex Mono** | `font-body` |

Add to `tailwind.config.ts`:
```ts
fontFamily: {
  display: ['"Bebas Neue"', 'sans-serif'],
  heading: ['Anton', 'sans-serif'],
  body:    ['"IBM Plex Mono"', 'monospace'],
}
```

### Motion
- **Page load**: Grid lines "draw in" with a CSS `scaleX`/`scaleY` animation (200–400ms stagger)
- **Card hover**: Colored fill floods the card border (background color shift, 150ms)
- **CTA hover**: Button background flips from yellow → red with `transition-colors duration-150`

---

## 📁 Project Structure

```
airbed/
├── src/
│   ├── app/
│   │   ├── page.tsx              # Home Page
│   │   ├── catalogue/
│   │   │   └── page.tsx          # Catalogue Page
│   │   └── rooms/
│   │       └── [id]/
│   │           └── page.tsx      # Room Detail Page
│   ├── components/
│   │   ├── layout/
│   │   │   ├── NavBar.tsx
│   │   │   └── MondrianGrid.tsx  # Reusable grid wrapper
│   │   ├── home/
│   │   │   ├── HeroCell.tsx
│   │   │   ├── SearchBar.tsx
│   │   │   └── FeaturedRow.tsx
│   │   ├── catalogue/
│   │   │   ├── FilterPanel.tsx
│   │   │   ├── MapView.tsx
│   │   │   └── ListingCard.tsx
│   │   └── room/
│   │       ├── PhotoGrid.tsx
│   │       ├── AmenitiesBlock.tsx
│   │       └── ReservePanel.tsx
│   ├── types/
│   │   └── listing.ts
│   └── styles/
│       └── globals.css
├── tailwind.config.ts
└── next.config.ts
```

---

## 🏠 Page 1 — Home Page (`/`)

### Purpose
First impression. Communicates the brand, lets users search, and surfaces popular listings.

### Layout — Mondrian Composition

```
┌──────────────┬───────┬────────────────┐  ← border-4 border-black
│              │ YELLOW│                │
│   HERO CELL  │  CELL │  NAV / LOGO    │
│  (bg-white)  │       │  (bg-blue)     │
│              ├───────┤                │
│  Big tagline │ RED   │                │
│  + Search    │ ACCENT│                │
├──────────────┴───────┴────────────────┤
│         POPULAR LISTINGS ROW          │
│  [Card]  [Card]  [Card]  [Card]       │  ← bg-white cells, black borders
├───────────────────────────────────────┤
│  Featured Cities  │  Promo CTA Block  │
│  (bg-yellow)      │  (bg-red)         │
└───────────────────┴───────────────────┘
```

### Key Components

#### `NavBar.tsx`
- Logo: **"AirBed"** in Bebas Neue, white on `bg-mondrian-blue`, full left cell
- Links: Explore · Wishlists · Log In — monospaced, uppercase
- `border-b-4 border-black` separating nav from content

#### `HeroCell.tsx`
- Tagline: **"YOUR STAY. YOUR CANVAS."** — Anton, ~6xl, black text
- Sub-copy: *"Find rooms that feel like art."* — IBM Plex Mono, sm
- Background: `bg-mondrian-white` with a thick red left border as accent stripe

#### `SearchBar.tsx`
- Pill-less, rectangular inputs: Where · Check-in · Check-out · Guests
- `border-2 border-black bg-mondrian-yellow` on focus
- Search button: `bg-mondrian-red text-white font-heading uppercase`

#### `FeaturedRow.tsx` / `ListingCard.tsx`
- Each card is a Mondrian cell: `border-2 border-black`
- Top: square photo crop
- Bottom: name (Anton), location (mono), price badge in `bg-mondrian-red text-white`
- Rating: displayed as ★ followed by score in yellow cell

---

## 📋 Page 2 — Catalogue Page (`/catalogue`)

### Purpose
Browse + filter listings. Map on one side, list on the other — mirroring the Airbnb screenshot.

### Layout — Mondrian Composition

```
┌──────────────────────────────────────────────┐
│  FILTER BAR  (bg-black, white mono text)     │  ← sticky top
├─────────────────────┬────────────────────────┤
│                     │  LISTING CARDS GRID    │
│   MAP VIEW          │  ┌──────┬──────┐       │
│   (bg-white)        │  │ Card │ Card │       │
│                     │  ├──────┼──────┤       │
│  Price pins:        │  │ Card │ Card │       │
│  bg-red, black text │  └──────┴──────┘       │
│                     │  "Over 1,000 homes"    │
└─────────────────────┴────────────────────────┘
```

### Key Components

#### `FilterPanel.tsx`
- Sticky header row: Price · Rooms · Amenities · Dates
- Each filter is a `border-2 border-black` rectangular button
- Active filter: `bg-mondrian-yellow font-bold`

#### `MapView.tsx`
- Embedded map (Mapbox or Leaflet)
- Price pins: rectangular `bg-mondrian-red` labels with black border — no bubbles
- Selected pin highlights to `bg-mondrian-yellow`

#### `ListingCard.tsx` (catalogue variant)
- Wider than home cards; horizontal layout option on desktop
- Superhost badge: `bg-mondrian-blue text-white font-body uppercase text-xs px-2 py-1 border border-black`
- Price: crossed-out original + bold discounted in red cell

---

## 🛏 Page 3 — Room Detail Page (`/rooms/[id]`)

### Purpose
Sell the specific room. Full photo experience, host info, amenities, and reservation widget.

### Layout — Mondrian Composition

```
┌──────────────────────────────────────────────┐
│  PHOTO GRID  (4 cells, Mondrian proportions) │
│  ┌──────────────────┬──────────┬─────────┐   │
│  │   MAIN PHOTO     │  Photo 2 │ Photo 3 │   │
│  │   (large cell)   ├──────────┼─────────┤   │
│  │                  │  Photo 4 │  YELLOW │   │
│  └──────────────────┴──────────┴─────────┘   │
├──────────────────────┬───────────────────────┤
│  LISTING DETAILS     │  RESERVE PANEL        │
│                      │  (bg-mondrian-yellow) │
│  Title (Anton, 3xl)  │  Price / night        │
│  Host (Superhost)    │  Date picker          │
│  ─────────────────   │  Guest count          │
│  Self check-in ✓     │  [RESERVE] red btn    │
│  Extra spacious ✓    │                       │
│  City view ✓         │  "Rare find!" badge   │
├──────────────────────┴───────────────────────┤
│  REVIEWS SECTION  (bg-white, grid of quotes) │
└──────────────────────────────────────────────┘
```

### Key Components

#### `PhotoGrid.tsx`
- 4 photos arranged in a Mondrian-style asymmetric grid (CSS Grid)
- All cells separated by `gap-1 border-black` (thin black gutters = grid lines)
- Main photo: `col-span-2 row-span-2`

#### `AmenitiesBlock.tsx`
- Icon + label pairs in mono font
- Each amenity row has `border-b-2 border-black`
- Section header in Anton uppercase

#### `ReservePanel.tsx`
- Sticky on desktop (`sticky top-4`)
- Background: `bg-mondrian-yellow border-4 border-black`
- Price display: strikethrough original (gray) + bold discounted in `text-mondrian-red`
- Date inputs: `border-2 border-black bg-white font-body`
- Reserve CTA: `bg-mondrian-red text-white font-heading text-xl uppercase w-full border-2 border-black hover:bg-mondrian-blue transition-colors`
- "Rare find!" badge: small `bg-mondrian-red text-white font-body`

---

## ⚙️ Technical Notes

### Stack
- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS v3 with custom config
- **Icons**: Lucide React
- **Map**: Leaflet or Mapbox GL JS
- **Fonts**: Google Fonts via `next/font/google`

### Tailwind Config Highlights (`tailwind.config.ts`)
```ts
import type { Config } from 'tailwindcss'

export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'mondrian-red':    '#D32F2F',
        'mondrian-blue':   '#1565C0',
        'mondrian-yellow': '#FDD835',
        'mondrian-white':  '#FAFAFA',
        'mondrian-black':  '#111111',
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'sans-serif'],
        heading: ['Anton', 'sans-serif'],
        body:    ['"IBM Plex Mono"', 'monospace'],
      },
      borderWidth: {
        '6': '6px',
      },
    },
  },
} satisfies Config
```

### Global CSS Reset (`globals.css`)
```css
* {
  border-radius: 0 !important; /* Enforce Mondrian — no curves */
  box-sizing: border-box;
}
```

### Core Type (`listing.ts`)
```ts
export interface Listing {
  id: string
  title: string
  type: 'entire_home' | 'private_room' | 'shared_room'
  city: string
  state: string
  guests: number
  bedrooms: number
  beds: number
  baths: number
  pricePerNight: number
  originalPrice?: number
  rating: number
  reviewCount: number
  images: string[]
  host: {
    name: string
    isSuperhost: boolean
    yearsHosting: number
    avatarUrl: string
  }
  amenities: string[]
  isFeatured?: boolean
  isRareFind?: boolean
}
```

---

## ✅ Implementation Checklist

### Setup
- [ ] `npx create-next-app@latest airbed --typescript --tailwind`
- [ ] Add Google Fonts: Bebas Neue, Anton, IBM Plex Mono
- [ ] Configure `tailwind.config.ts` with Mondrian tokens
- [ ] Add global CSS border-radius reset

### Components
- [ ] `NavBar.tsx` — Mondrian blue, Bebas Neue wordmark
- [ ] `ListingCard.tsx` — shared across Home + Catalogue
- [ ] `SearchBar.tsx` — rectangular, yellow-on-focus
- [ ] `FilterPanel.tsx` — sticky, black bar
- [ ] `MapView.tsx` — rectangular price pins
- [ ] `PhotoGrid.tsx` — asymmetric Mondrian photo layout
- [ ] `ReservePanel.tsx` — sticky yellow panel, red CTA
- [ ] `AmenitiesBlock.tsx`

### Pages
- [ ] `/` — Home: hero + search + featured listings
- [ ] `/catalogue` — Split map/list with filters
- [ ] `/rooms/[id]` — Full detail with reservation

---

*"I construct lines and color combinations on a flat surface, in order to express general beauty with the utmost awareness."*
*— Piet Mondrian*