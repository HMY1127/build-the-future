# HeroSection Specification

## Overview
- **Target file:** `src/components/HeroSection.tsx`
- **Screenshot:** `docs/design-references/desktop-1440-full.png` (first full viewport)
- **Interaction model:** time-driven (autoplay video background)

## DOM Structure
```
<section> [relative, full-width, 855px tall]
  <video> [position: absolute? covers entire section, object-fit: cover]
  <div> [gradient-overlay, absolute, inset-0]
  <div> [content, absolute or relative, z above video]
    <header> [nav]
    <div> [text content: H1 + subtitle]
    <div> [scroll-down indicator: mouse SVG + "Scroll Down" text]
```

## Computed Styles

### Section container
- width: 1425px (full bleed); height: 855px
- position: relative
- display: flex; flexDirection: column; justifyContent: center; alignItems: center
- backgroundColor: rgb(255, 255, 255) [but video covers it]
- overflow: visible

### Video element
- width: 1425px; height: 855px
- position: static (video fills section via flex)
- objectFit: cover; maxWidth: 100%
- overflow: clip
- Note: video is INSIDE the section and acts as bg via layout (not position: absolute)
- src: https://videos.pexels.com/video-files/29040258/12554222_2560_1440_30fps.mp4
- poster: /images/hero-poster.webp
- autoPlay loop muted playsInline

### Gradient overlay div
- position: absolute; inset: 0
- background: linear-gradient(rgba(66, 68, 90, 0) 0%, rgb(0, 0, 0) 100%)
- z-index: 1

### H1 text
- font-family: Afacad (var(--font-heading))
- font-size: 112px; font-weight: 700
- line-height: 112px; letter-spacing: -4.48px
- color: rgb(255, 255, 255)
- width: ~719px
- position: absolute (overlaid on video)

### Subtitle paragraph block
- Three <p> elements stacked:
  - "我们是一个"
  - "集创意、策划、设计、营销于"
  - "一体的创新团队"
- font-family: Noto Sans SC; font-size: 16px; color: white
- position: absolute

### Scroll Down indicator
- Mouse SVG icon: /images/mouse.svg
- Text: "Scroll Down"
- fontSize: ~12px; color: white
- position: absolute, bottom area of hero
- CSS bounce animation on mouse icon

## States & Behaviors

### Video autoplay
- <video autoPlay loop muted playsInline>
- objectFit: cover, fills the section

### Nav overlay (child of hero)
- The sticky nav sits inside the hero as its first child
- Stays at top of page via sticky positioning

## Assets
- Video src: `https://videos.pexels.com/video-files/29040258/12554222_2560_1440_30fps.mp4`
- Video poster: `public/images/hero-poster.webp`
- Mouse icon: `public/images/mouse.svg`

## Text Content (verbatim)
- H1: "build the future with Creght."
- P1: "我们是一个"
- P2: "集创意、策划、设计、营销于"
- P3: "一体的创新团队"
- Scroll indicator: "Scroll Down"

## Responsive Behavior
- **Desktop (1440px):** 855px tall, H1 112px
- **Mobile (390px):** full width, H1 scales down ~40-60px, content stacks
- **Breakpoint:** ~768px
