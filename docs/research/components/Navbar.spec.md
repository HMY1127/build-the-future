# Navbar Specification

## Overview
- **Target file:** `src/components/Navbar.tsx`
- **Screenshot:** `docs/design-references/desktop-1440-full.png` (top portion)
- **Interaction model:** click-driven (hamburger opens full-screen overlay)

## DOM Structure
```
<header> [sticky, full-width, z-10]
  <nav> [flex row, space-between, 1305px wide, centered]
    <a href="/"> <img src="/images/logo.svg" /> </a>
    <img src="/images/menu.svg" /> [hamburger button]
```

## Computed Styles

### Header wrapper
- position: sticky; top: 0; z-index: 10
- width: 100%; height: 73px
- display: flex; justifyContent: center; alignItems: center
- backgroundColor: transparent (rgba(0,0,0,0)) — stays transparent always
- padding: 20px 0px
- transition: all

### Nav inner (1305px container)
- display: flex; flexDirection: row; justifyContent: space-between; alignItems: center
- width: 1305px; height: 33px
- backgroundColor: transparent

### Logo img
- width: 138px; height: 45px (natural size)
- cursor: pointer

### Hamburger img
- width: 9px; height: 2px (natural — custom SVG bar icon)
- cursor: pointer

## States & Behaviors

### Hamburger click → full-screen nav overlay
- Click hamburger → show full-screen fixed overlay
- Overlay contains: Home, Work, News links
- **Trigger:** onClick on hamburger img
- **State A:** overlay hidden (display: none or opacity 0)
- **State B:** overlay visible (position: fixed, inset: 0, zIndex: 100, bg: rgba(0,0,0,0.95))
- **Transition:** opacity 0 → 1, duration ~0.3s

### Hover states
- Logo: no visible change
- Hamburger: opacity 1 → 0.7

## Assets
- Logo: `public/images/logo.svg`
- Hamburger: `public/images/menu.svg`

## Text Content
Nav links in overlay: Home, Work, News

## Responsive Behavior
- **Desktop (1440px):** sticky bar, logo left, hamburger right, nav centered max 1305px
- **Mobile (390px):** separate mobile component (hide-mobile on desktop nav); same structure but different widths
- **Breakpoint:** mobile variant activates at ~768px
