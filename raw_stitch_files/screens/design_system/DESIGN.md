---
name: Ethereal Luminance
colors:
  surface: '#f6fbf4'
  surface-dim: '#d7dbd5'
  surface-bright: '#f6fbf4'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f0f5ee'
  surface-container: '#ebefe9'
  surface-container-high: '#e5e9e3'
  surface-container-highest: '#dfe4dd'
  on-surface: '#181d19'
  on-surface-variant: '#434843'
  inverse-surface: '#2d322e'
  inverse-on-surface: '#eef2ec'
  outline: '#737872'
  outline-variant: '#c3c8c1'
  surface-tint: '#526254'
  primary: '#526254'
  on-primary: '#ffffff'
  primary-container: '#b7c9b8'
  on-primary-container: '#455548'
  inverse-primary: '#b9cbba'
  secondary: '#6f5a4c'
  on-secondary: '#ffffff'
  secondary-container: '#faddcb'
  on-secondary-container: '#756052'
  tertiary: '#6b5c42'
  on-tertiary: '#ffffff'
  tertiary-container: '#d5c2a2'
  on-tertiary-container: '#5d4f36'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d5e7d6'
  primary-fixed-dim: '#b9cbba'
  on-primary-fixed: '#101f14'
  on-primary-fixed-variant: '#3b4b3e'
  secondary-fixed: '#faddcb'
  secondary-fixed-dim: '#dcc1b0'
  on-secondary-fixed: '#27180e'
  on-secondary-fixed-variant: '#564336'
  tertiary-fixed: '#f4e0be'
  tertiary-fixed-dim: '#d7c4a4'
  on-tertiary-fixed: '#241a06'
  on-tertiary-fixed-variant: '#52452c'
  background: '#f6fbf4'
  on-background: '#181d19'
  surface-variant: '#dfe4dd'
typography:
  display-lg:
    fontFamily: Bodoni Moda
    fontSize: 72px
    fontWeight: '400'
    lineHeight: 84px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Bodoni Moda
    fontSize: 48px
    fontWeight: '400'
    lineHeight: 56px
  headline-lg-mobile:
    fontFamily: Bodoni Moda
    fontSize: 32px
    fontWeight: '400'
    lineHeight: 40px
  headline-md:
    fontFamily: Bodoni Moda
    fontSize: 32px
    fontWeight: '500'
    lineHeight: 40px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 32px
    letterSpacing: 0.01em
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 28px
  label-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.1em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  container-max: 1280px
  edge-margin-desktop: 64px
  edge-margin-mobile: 24px
  gutter: 32px
  section-gap: 120px
  stack-sm: 8px
  stack-md: 16px
  stack-lg: 32px
---

## Brand & Style
The design system is centered on the concept of "Ethereal Luminance"—a high-end, feminine aesthetic that merges the precision of luxury jewelry with a soft, organic tactile experience. It targets a discerning audience looking for an intimate, boutique digital atmosphere. 

The style is a sophisticated blend of **Minimalism** and **Soft-Tactility (Neomorphism)**. By utilizing light-drenched surfaces and diffused shadows, the UI creates a sense of physical presence, as if the elements are sculpted from ivory and precious metals. The emotional response should be one of serenity, prestige, and warmth, moving away from the coldness of traditional luxury into a more inviting, "glowy" digital space.

## Colors
The palette is derived from the natural luminescence of pearls, sage leaves, and rose gold. 

*   **Primary (Sage & Mint):** Use `#B7C9B8` (Sage) and `#D9E3D8` (Soft Mint) for interactive elements and brand accents. These should feel organic and calm.
*   **Background (Cream & Ivory):** The primary canvas is `#FAF9F6` (Warm White). Avoid pure white to maintain the soft, luxury feel.
*   **Accents (Rose Gold & Peach):** `#DCC1B0` (Rose Gold) and `#F5D6C6` (Soft Peach) are used for high-impact call-to-actions, hover states, and decorative flourishes.
*   **Neutral:** Use a desaturated olive-grey `#6B706B` for body text to ensure legibility while maintaining a lower contrast than pure black, which can feel too harsh for this aesthetic.

## Typography
The typography strategy pairings high-contrast editorial elegance with modern readability.

*   **Headlines:** **Bodoni Moda** provides the "high-fashion" verticality and sharp serifs required for a luxury jewelry brand. Use generous line height to allow the characters to breathe.
*   **Body:** **Plus Jakarta Sans** offers a soft, geometric clarity that complements the rounded UI elements. Its open counters ensure readability even at smaller sizes against low-contrast backgrounds.
*   **Hierarchy:** Use the `label-md` style for category tags and small metadata, emphasizing the luxury feel through increased letter spacing and uppercase styling.

## Layout & Spacing
This design system utilizes a **Fixed Grid** approach for desktop to create a curated, gallery-like experience.

*   **Margins:** Generous outer margins (64px) ensure the content feels like it is floating in a vast, calm space.
*   **Whitespace:** Negative space is a functional element here. Use `section-gap` (120px) liberally between different product collections to focus the user’s attention entirely on one "story" at a time.
*   **Reflow:** On mobile, margins reduce to 24px, and the 12-column grid collapses to a 2-column or 1-column stack to prioritize large imagery.

## Elevation & Depth
Depth is the "unique" differentiator of this design system, achieved through a refined **Neomorphic-Glassmorphism** hybrid.

*   **The Soft Extrusion:** UI cards should appear to be pushed up from the background. This is achieved using two shadows: a light shadow (`-8px -8px 20px #FFFFFF`) on the top-left and a soft, tinted shadow (`8px 8px 20px #E8E4D9`) on the bottom-right.
*   **Border Glows:** Use a 1px solid border with a very light opacity (10-15%) of the Primary Sage or Rose Gold color to define edges without breaking the "soft" feel.
*   **Backdrop Blur:** For overlays and navigation bars, use a 20px backdrop blur with a 70% opacity ivory fill to create a frosted-glass effect that feels like expensive vanity mirrors.

## Shapes
Shapes are intentionally soft to mimic the curves of the jewelry and the floral elements of the logo.

*   **Standard Elements:** Cards and input fields use `rounded-lg` (1rem).
*   **Buttons & Icons:** Use `rounded-xl` (1.5rem) or full pill-shapes to invite touch and emphasize the feminine, approachable luxury.
*   **Image Containers:** Should always feature rounded corners to prevent the "sharpness" of photography from clashing with the soft UI.

## Components

*   **Buttons:** Primary buttons use a subtle vertical gradient from Rose Gold to Peach. They should have a soft inner glow on the top edge to simulate a 3D metallic button.
*   **Cards:** Product cards are the hero component. They feature the dual-shadow neomorphic lift, with a "glow" border that intensifies on hover. The image inside should have a slight zoom effect when hovered.
*   **Chips/Tags:** Used for "New Collection" or "Limited Edition" labels. These should be semi-transparent sage green with high letter-spacing on the text.
*   **Input Fields:** Ghost-style inputs with the soft ivory background. Instead of a heavy border, use a subtle inset shadow to make them appear recessed into the surface.
*   **Lists:** Navigation and product lists use the `Bodoni Moda` typeface for titles, with ample vertical padding between items to maintain the premium, unhurried feel.
*   **Product Detail Layers:** Use glassmorphic "drawers" that slide from the right for quick-view details, maintaining the context of the shop floor behind the frosted pane.