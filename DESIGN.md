# Design Brief: Thaiseerul Quran

## Direction
Refined Islamic heritage meets modern functionality. Elegant, respectful, calming—befitting Quranic study. Card-based CRUD dashboard for class management.

## Palette
| Token | OKLCH | Hex | Role |
|-------|-------|-----|------|
| **Primary** (Green) | `35.2 0.15 152.5` | #06844a | Emerald trust, Islamic tradition |
| **Accent** (Gold) | `72 0.18 85.5` | #d4af37 | Luxury, reverence, highlights |
| **Background** | `0.99 0 0` | #fefef8 | Purity, clarity |
| **Foreground** (Charcoal) | `0.2 0.01 248` | #333333 | Deep text, strong contrast |
| **Secondary** (Beige) | `0.92 0.01 248` | #ebebeb | Breathing room, card backgrounds |

## Typography
| Layer | Font | Usage |
|-------|------|-------|
| Display | Lora | Headings, calligraphy accents (Bismillah) |
| Body | DM Sans | Content, labels, instructions |
| Mono | Geist Mono | Data tables, numeric values |

## Structural Zones
- **Header**: Primary green bg, white text, geometric Islamic border-top
- **Content**: White/secondary-light card grid, 1rem gap
- **Interactive**: Primary green CTAs, gold accents on active states
- **Footer**: Muted border-top, secondary grey bg

## Shape & Spacing
- Borders: `0.5rem` (minimal, modern)
- Gaps: `1rem` default, `0.5rem` dense, `2rem` relaxed
- Shadows: Subtle elevation (0 4px 12px, 8% opacity)
- Density: Card-based, high whitespace for clarity

## Component Patterns
- Buttons: Primary (green), Secondary (outlined), Accent (gold for destructive/highlight)
- Cards: White bg, subtle shadow, 0.5rem radius
- Inputs: Light grey border, green focus ring
- Status: Green ✓ (paid), Red ✗ (pending), Gold (highlight)

## Motion
- Default: `all 0.3s cubic-bezier(0.4, 0, 0.2, 1)` (smooth ease-out)
- Hover: Text/icon brightens, button lifts (box-shadow increase)
- Form focus: Green ring, no jump

## Decorative Elements
- Islamic geometric border patterns (repeating 45° diagonal stripes, low opacity)
- Mosque silhouette watermark (optional, hero section)
- Crescent moon in header/brand area
- Quran book icon in student list headers

## Differentiation
Authentic Islamic color language (not generic tech blue). Subtle geometric patterns throughout. Arabic-first typography pairing. Minimal but intentional adornment—never cluttered.

## Constraints
- Mobile-first breakpoints: `sm: 640px`, `md: 768px`, `lg: 1024px`
- Dark mode: Yes, for accessibility and evening use
- Offline: CSS tokens support pre-rendered static pages
- Accessibility: WCAG AA+ contrast, all interactive elements keyboard-navigable
