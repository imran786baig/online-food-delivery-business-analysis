# ZaikaGo Design System (v1.0)

**Project:** Online Food Delivery Management System (OFDMS)
**Brand:** ZaikaGo (a fictional brand made for this portfolio project). Tagline: *Good food, delivered on time.*
**Prepared by:** [Your Name], Business Analyst (Portfolio Project)

This design system is the single reference for the high-fidelity screens and the interactive prototype (`interactive_prototype/`). Every value below is a CSS variable in `interactive_prototype/styles.css`, so the documentation and the build stay in step.

## 1. Design principles

1. **Clear before clever.** Customers order when they're hungry and short on time, so every screen has one obvious primary action.
2. **Money is always visible.** Prices, fees, discounts and totals appear in PKR (`Rs. 1,589`) at every step. Nothing is hidden until the last screen.
3. **Status you can trust.** Order status uses the same 11 names as the FRD and the order lifecycle diagram.
4. **Mobile first.** Layouts are designed at 360 px and scale up to 1440 px (NFR-008).
5. **Accessible by default.** Text meets WCAG 2.1 AA contrast, focus is visible, and status is never shown by colour alone (NFR-009).

## 2. Colour

| Token | Hex | Use |
|---|---|---|
| `--brand-600` | `#C2410C` | Primary buttons, links, active states (AA on white: 5.2:1) |
| `--brand-700` | `#9A3412` | Hover and pressed states, headings in documents |
| `--brand-500` | `#EA580C` | Illustrations and accents only (not for text) |
| `--brand-100` / `--brand-50` | `#FFEDD5` / `#FFF7ED` | Selected backgrounds, highlight panels |
| `--ink-900` | `#111827` | Body text |
| `--ink-700` | `#374151` | Secondary text |
| `--ink-500` | `#6B7280` | Muted text, helper text |
| `--ink-300` / `--ink-200` | `#D1D5DB` / `#E5E7EB` | Borders, dividers |
| `--bg` | `#FFFBF7` | Page background (warm off-white) |
| `--success` | `#047857` | Delivered, Accepted, Open, payment success |
| `--warning` | `#B45309` | Pending, Preparing, countdown below 2 min |
| `--danger` | `#B91C1C` | Errors, Rejected, Cancelled, Delivery Failed |
| `--info` | `#1D4ED8` | Informational messages, Out for Delivery |

Each semantic colour has a light background token (`--success-bg`, `--warning-bg`, `--danger-bg`, `--info-bg`) for badges and alerts.

## 3. Typography

Font family: **Inter**, falling back to Segoe UI, system-ui, Arial. Documents use Calibri.

| Style | Size / weight | Use |
|---|---|---|
| H1 | 28 px / 800 | Page title |
| H2 | 22 px / 700 | Section title |
| H3 | 17 px / 700 | Card title, restaurant name |
| Body | 15 px / 400, line height 1.5 | Default text |
| Small | 13 px / 400 | Helper text, metadata |
| Badge | 12 px / 700 | Status badges |

Prices use tabular figures (`font-variant-numeric: tabular-nums`) so totals line up.

## 4. Spacing, radius and elevation

- **Spacing scale:** 4, 8, 12, 16, 24, 32, 48 px (`--s1` to `--s7`).
- **Radius:** 8 px for inputs and buttons, 12 px for cards, 16 px for hero panels, and pill shapes for chips and badges.
- **Shadows:** `--shadow-1` for cards, `--shadow-2` for modals and the floating cart.
- **Grid:** 1200 px max content width, 24 px gutters, and a 12-column layout on desktop. A single column below 720 px.

## 5. Components

| Component | Variants | Notes |
|---|---|---|
| Button | Primary, Secondary, Ghost, Danger, Success, Disabled; regular and small | Minimum touch target 44 × 44 px; one primary button per view |
| Input | Default, focus, error, disabled | Label always visible above the field; error text below in `--danger` with an icon |
| Chip | Default, selected | Filters (cuisine, rating, delivery time) |
| Badge | Order status (11), Open / Paused, Sold out, Promo | Text label plus colour, never colour alone |
| Card | Restaurant card, menu item row, order card, KPI tile | |
| Stepper | Order tracking (Placed → Delivered) | Current step highlighted; timestamps shown |
| Quantity control | − / value / + | Range 1 to 20 (validation rule) |
| Alert | Info, success, warning, error | Used for payment failure, auto-cancel and similar messages |
| Modal | Rating, complaint, reject reason | Focus trapped; Esc closes |
| Countdown | Restaurant 5-minute response timer | Turns warning colour below 2 minutes |
| Table | Admin and restaurant lists | Sticky header, row hover |

## 6. Order status badges

| Status | Colour |
|---|---|
| Pending Payment | Warning |
| Placed | Info |
| Accepted, Preparing, Ready for Pickup | Warning (in progress) |
| Out for Delivery | Info |
| Delivered | Success |
| Payment Failed, Rejected, Cancelled, Delivery Failed | Danger |

## 7. Content style

- Currency: `Rs. 1,589` (Rs. with a full stop, a space, then a comma thousands separator).
- Phone: `+92 300 1234567`. Order ID: `ZG-261209-0042`. Time: `7:45 PM`.
- Error messages say what happened and what to do next, in plain English: *"Payment was not completed. You have not been charged."*

## 8. Imagery

Food images in the prototype are simple original SVG illustrations created for this project. No stock photos or real restaurant photos are used. In production, restaurants upload their own JPG/PNG images (maximum 2 MB, per the validation rules).

## 9. Files

| File | Purpose |
|---|---|
| `interactive_prototype/index.html` | Clickable hi-fi prototype (open in any modern browser) |
| `high_fidelity_previews/*.png` | Screenshots of the 13 screens on desktop plus 4 mobile views |
| `low_fidelity_wireframes/svg` and `png` | 13 annotated low-fidelity wireframes |
| `figma_import_svg/*.svg` | The same wireframes as SVGs, ready to drag into Figma |
| `ZaikaGo_Design_System_Sheet.svg` / `.png` | Visual style sheet (colours, type, components) |
