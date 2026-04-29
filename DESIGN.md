---
name: Azure Clarity
colors:
  surface: '#f8f9fb'
  surface-dim: '#d9dadc'
  surface-bright: '#f8f9fb'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f3f4f6'
  surface-container: '#edeef0'
  surface-container-high: '#e7e8ea'
  surface-container-highest: '#e1e2e4'
  on-surface: '#191c1e'
  on-surface-variant: '#434654'
  inverse-surface: '#2e3132'
  inverse-on-surface: '#f0f1f3'
  outline: '#737685'
  outline-variant: '#c3c6d6'
  surface-tint: '#0c56d0'
  primary: '#003d9b'
  on-primary: '#ffffff'
  primary-container: '#0052cc'
  on-primary-container: '#c4d2ff'
  inverse-primary: '#b2c5ff'
  secondary: '#585f6a'
  on-secondary: '#ffffff'
  secondary-container: '#dce3f0'
  on-secondary-container: '#5e6570'
  tertiary: '#314368'
  on-tertiary: '#ffffff'
  tertiary-container: '#495a81'
  on-tertiary-container: '#c1d2ff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dae2ff'
  primary-fixed-dim: '#b2c5ff'
  on-primary-fixed: '#001848'
  on-primary-fixed-variant: '#0040a2'
  secondary-fixed: '#dce3f0'
  secondary-fixed-dim: '#c0c7d3'
  on-secondary-fixed: '#151c25'
  on-secondary-fixed-variant: '#404751'
  tertiary-fixed: '#d8e2ff'
  tertiary-fixed-dim: '#b4c6f3'
  on-tertiary-fixed: '#051a3e'
  on-tertiary-fixed-variant: '#35466c'
  background: '#f8f9fb'
  on-background: '#191c1e'
  surface-variant: '#e1e2e4'
typography:
  headline-xl:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: '1.2'
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: '1.3'
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '600'
    lineHeight: '1.4'
    letterSpacing: '0'
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
    letterSpacing: '0'
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.5'
    letterSpacing: '0'
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '500'
    lineHeight: '1.2'
    letterSpacing: 0.02em
  label-caps:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: 0.06em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 4px
  xs: 8px
  sm: 16px
  md: 24px
  lg: 32px
  xl: 48px
  gutter: 24px
  margin: 32px
---

## Brand & Style

The design system is anchored in the **Corporate / Modern** aesthetic, filtered through a lens of strict **Minimalism**. It is engineered for high-density information environments where cognitive load must be minimized. The brand personality is authoritative yet accessible, evoking a sense of calm efficiency and precision.

The visual language relies on significant whitespace to group related data, avoiding unnecessary decorative elements. The emotional response is one of reliability and "quiet power," ensuring that the user's focus remains entirely on data insights rather than the interface itself.

## Colors

The palette is a monochromatic exploration of blue, supported by a vast architecture of white and cool grays.

- **Primary Blue:** A deep, professional cobalt used for primary actions, active states, and critical data points.
- **Secondary Blue:** A soft, desaturated wash used for subtle highlights, hover states, and background layering.
- **Deep Navy (Tertiary):** Reserved for high-contrast typography and iconography to ensure AAA accessibility.
- **Surface Neutrals:** A range of cool grays (from white to smoke) defines the layout structure without creating visual noise.

Data visualization should utilize a curated range of blue tints and shades, using a single contrasting accent color (such as a soft amber) only for urgent alerts or errors.

## Typography

This design system utilizes **Inter** exclusively for its systematic, utilitarian nature and exceptional legibility at small sizes.

The typographic scale is highly disciplined. Headlines use a semi-bold weight and tighter letter-spacing to appear grounded. Body text prioritizes a generous line height (1.5 - 1.6) to facilitate long-form data reading. For metadata and table headers, the `label-caps` style provides a clear structural distinction without requiring larger font sizes.

## Layout & Spacing

The layout follows a **Fluid Grid** model with a 12-column structure for the main content area. A fixed-width sidebar (240px) persists on the left to provide a stable navigational anchor.

Spacing is based on a **4px baseline rhythm**. Layout margins are generous (32px) to provide "breathing room" for dense data tables. Components within the dashboard should prioritize internal padding over external margins to maintain a cohesive, "card-based" structural feel.

## Elevation & Depth

Depth is conveyed through **Tonal Layers** and **Ambient Shadows**. The design system avoids heavy shadows, instead using subtle, highly-diffused shadows with a slight blue tint (`rgba(0, 82, 204, 0.08)`) to lift active cards from the background.

- **Level 0 (Background):** Neutral light gray (#F4F5F7).
- **Level 1 (Cards/Surface):** Pure white with a 1px border (#E1E4E8).
- **Level 2 (Hover/Floating):** Pure white with an ambient shadow (8px blur, 4px Y-offset).
- **Level 3 (Modals):** Pure white with a deep diffused shadow (24px blur, 12px Y-offset).

## Shapes

The shape language is **Soft (Level 1)**. This subtle rounding (4px for standard components, 8px for containers) strikes a balance between the rigid "industrial" feel of sharp corners and the "playful" feel of highly rounded elements.

This level of roundedness reinforces the corporate identity while making the interface feel modern and approachable. Data bars and progress indicators should use the same 4px radius, while checkboxes remain slightly squared (2px) to maintain a precise, "checkbox" affordance.

## Components

- **Buttons:** Primary buttons are solid Blue (#0052CC) with white text. Secondary buttons use a ghost style (Primary Blue border or text-only) to maintain hierarchy.
- **Cards:** The primary container for all data. Cards feature a 1px soft border and no shadow in their default state, gaining a subtle shadow only on hover or when containing high-priority content.
- **Input Fields:** Minimalist design with a 1px gray border that transitions to Primary Blue on focus. Labels are positioned above the field using `label-md`.
- **Chips/Badges:** Used for status. They utilize the `label-caps` type style and a "soft" background (e.g., Success = Light Green background with Dark Green text) rather than high-saturation fills.
- **Data Tables:** High-density with `body-md` text. Row dividers are faint (0.5px) to guide the eye without creating a "grid-locked" feel.
- **Navigation:** Vertical sidebar using `body-md` icons and text. Active states are indicated by a 4px vertical "pill" on the left edge and a soft blue background tint.
