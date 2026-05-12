# FeedbackFlow — Design Brief

## Aesthetic Direction
Clean, modern, touch-first feedback collection UI. Light mode with indigo accents and card-based hierarchy. Approachable, premium, and accessibility-first.

## Purpose & Emotional Tone
We help service businesses gather actionable customer feedback effortlessly. The interface prioritizes simplicity, trust, and positive confirmation. Touch-friendly for mobile-first users on service sites.

## Color Palette

| Token | OKLCH | Hex | Use |
|-------|-------|-----|-----|
| Primary (Indigo) | 0.51 0.22 282 | #4f46e5 | Buttons, active states, highlights |
| Accent (Amber) | 0.65 0.22 78 | #fbbf24 | Star ratings, success indicators |
| Background | 0.98 0 0 | #faf8f6 | Page bg |
| Card | 1.0 0 0 | #ffffff | Form containers |
| Border | 0.88 0 0 | #e2e8f0 | Subtle dividers, pill outlines |
| Foreground | 0.15 0 0 | #1e293b | Primary text |
| Muted | 0.92 0 0 | #e8eaed | Disabled, placeholder |

## Typography
**Display/Body:** Plus Jakarta Sans (400, 500, 700, 800)
- Display: Bold, friendly sans-serif, 400–800 weights
- Body: Same font, 400–600, mobile-first sizing
- Mono: System monospace for code/timestamps

## Elevation & Depth
- **Cards:** Subtle shadow `shadow-lg shadow-slate-200`, 2rem radius, elevated on white
- **Buttons:** Drop shadow on primary actions, scale-down on active
- **Layers:** Card > input > background (three clear depth zones)

## Structural Zones

| Zone | Background | Border | Purpose |
|------|------------|--------|----------|
| Header | `bg-background` | `border-b border-border` | Brand, nav (sticky future) |
| Top Ad Banner | `bg-background` | none | 960×200px ad slot |
| Main Form (Card) | `bg-card` | `border border-border` | Feedback form, elevated |
| Bottom Ad Banner | `bg-background` | none | 960×200px ad slot |
| Footer | `bg-muted/30` | `border-t border-border` | Sticky, copyright + nav links |

## Component Patterns
- **Star Rating:** Five hollow stars, amber on hover/click, size 3xl
- **Category Pills:** Bordered 2px slate, indigo fill on `.active`, rounded-full, 44px+ touch target
- **Textarea:** Rounded-2xl, slate-50 bg, focus ring indigo
- **Submit Button:** Full-width, indigo bg, bold text, rounded-2xl, shadow, active scale-95
- **Admin Table:** Minimal borders, hover bg-muted/50, monospace dates

## Spacing & Rhythm
- Form: `mb-8` between sections (breathing room)
- Inputs: `p-4` padding, consistent touch targets
- Cards: `p-8` padding
- Gaps: `gap-2` (pills), `gap-4` (sections)

## Motion & Interaction
- **Transitions:** `duration-200` for color/border changes on pills, stars, buttons
- **Hover States:** Border lightens, bg tints, cursor pointer
- **Active:** Button scales `active:scale-95` for tactile feedback
- **Confetti:** Canvas-confetti on 4–5 star submissions only

## Signature Detail
Inclusion of a branded emoji icon (✨) in an indigo-tinted badge above the headline. This small touch humanizes the form and signals gratitude.

## Constraints
- No gradients (solid colors only)
- No animations beyond transitions (smooth, purposeful)
- Minimum 44px touch targets on all interactive elements
- Contrast AA+ in light mode
- All form text required → missing rating blocks submission
- Ads load from external CDN URL (no embedded images)

## Differentiation
Instead of bland form, we deliver a micro-experience: emoji badge, animated stars, pill-based categories, and confetti for great feedback. Every micro-interaction reinforces positivity and ease.
