# Page Topology — oc2wp6b7n7te.site.creght.com

## Overview
Single-page Chinese agency website. Black background, white text. Full-width layout, max content width 1200px for most sections (1425px for hero/work/footer).

## Section Order (top → bottom)

| # | Name | Class | Position | Z-index | Width | Height | Interaction |
|---|------|-------|----------|---------|-------|--------|-------------|
| 0 | **Navbar** | `usecomponent mQCiLGelTKl` | **sticky** top:0 | **10** | 1425px | 73px | click-driven (hamburger opens overlay) |
| 1 | (mobile nav variant) | hide-mobile duplicate | sticky | 10 | — | — | mobile only |
| 2 | **Hero** | `frame mQCiLGcAuln` | relative | — | 1425px | 855px | time-driven (video) |
| 3 | **SectionDivider 01** | `frame mQCiLGePKRr hide-mobile` | relative | — | 1425px | 320px | static |
| 4 | **OurStory** | `frame mQCiLGelTKc` | relative | — | 1200px | 1056px | scroll-driven (fade-up IntersectionObserver) |
| 5 | **SectionDivider 02** | `frame mQCiLGePKRG hide-mobile` | relative | — | 1425px | 320px | static |
| 6 | **OurFeatures** | `frame mQCiLGelTIN weave-hidden` | relative | — | 1200px | 675px | scroll-driven (fade-up) |
| 7 | **SectionDivider 03** | `frame mQCiLGePKRP hide-mobile` | relative | — | 1425px | 320px | static |
| 8 | **OurServices** | `frame mQCiLGelTIt` | relative | — | 1200px | 838px | click-driven (accordion expand/collapse) |
| 9 | **SectionDivider 04** | `frame mQCiLGePKRY hide-mobile` | relative | — | 1425px | 320px | static |
| 10 | **OurWork** | `frame mQCiLGelTIP weave-hidden` | relative | — | 1425px | 1246px | time-driven (horizontal marquee, auto-scroll) |
| 11 | **SectionDivider 05** | `frame mQCiLGePKSh hide-mobile` | relative | — | 1425px | 320px | static |
| 12 | **News** | `frame mQCiLGelTJl` | relative | — | 1200px | 832px | static |
| 13 | **Footer** | `usecomponent mQCiLGelTLe` | relative | — | 1425px | 534px | static (link hover) |
| 17–20 | **Mobile Nav Overlays** | `overlay … overlay-hide overlay-fixed` | **fixed** | high | — | — | click-driven (toggle) |

## Key Global Behaviors
- **Sticky nav**: `position: sticky; top: 0; z-index: 10`
- **Scroll fade-up**: Elements with `.weave-hidden` start at `opacity:0; transform:translateY(150px)` → animate to `opacity:1; transform:none` when entering viewport. Uses IntersectionObserver (JS-driven).
- **Mobile overlays** (indices 17-20): `overlay-hide` class = hidden; hamburger click removes class to show full-screen nav

## Page Layout Structure
```
<body>
  <div>  ← page root
    [0]  sticky nav (desktop)
    [1]  sticky nav (mobile)
    [2]  hero (video bg, full-bleed)
    [3]  section divider 01 (hide-mobile)
    [4]  our story (maxWidth 1200px centered)
    [5]  section divider 02
    [6]  our features (maxWidth 1200px)
    [7]  section divider 03
    [8]  our services (maxWidth 1200px)
    [9]  section divider 04
    [10] our work (full-bleed marquee)
    [11] section divider 05
    [12] news (maxWidth 1200px)
    [13] footer desktop
    [14] footer tablet
    [15] footer mobile
    [17-20] overlay nav panels (fixed)
  </div>
</body>
```
