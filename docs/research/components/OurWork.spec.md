# OurWork Specification

## Overview
- **Target file:** `src/components/OurWork.tsx`
- **Screenshot:** `docs/design-references/section-work.png`
- **Interaction model:** time-driven (horizontal auto-scrolling marquee)

## DOM Structure
```
<section> [full-bleed 1425px, column, gap 60px, fade-up on scroll]
  <h2> "Our Work"
  <div> [marquee container, overflow hidden, full-width]
    <div> [marquee-track, flex row, double-width for seamless loop]
      [10 work cards] × 2 (duplicate for seamless loop)
  <div> [CTA row: "合作咨询" + "查看所有案例"]
```

## Computed Styles

### Section container
- width: 1425px; height: ~1246px
- display: flex; flexDirection: column; justifyContent: center; alignItems: center; gap: 60px
- **Fade-up animation:** opacity: 0, transform: translateY(150px)

### H2
- font-family: Afacad; font-size: 64px; font-weight: 700; line-height: 70.4px; color: white

### Marquee outer (overflow hidden)
- width: 1425px; height: ~480px; overflow: hidden

### Marquee inner container
- display: flex; flex-direction: row; width: 2258px (wider than viewport)
- animation: marquee 30s linear infinite

### Work card (each)
- width: 426px; height: 480px
- borderRadius: 16px; overflow: hidden
- Contains an image (object-fit: cover, fills card)
- Images: /images/work/1.webp through /images/work/10.webp

### CTA row
- display: flex; gap: 16px; alignItems: center
- Two buttons: "合作咨询" (white bg, black text, /contact) and "查看所有案例" (outline/text, /works)

## States & Behaviors

### Marquee animation
```css
@keyframes marquee {
  from { transform: translateX(0); }
  to   { transform: translateX(-50%); }
}
.marquee-track {
  animation: marquee 30s linear infinite;
  display: flex;
  width: max-content; /* double the image set */
}
```
- Images: 1–10 repeated twice for seamless loop
- Image size: 426×480px each, borderRadius: 16px, overflow: hidden
- Gap between cards: ~8px or 0px (check: no gap mentioned in extraction)

### Scroll fade-up
- Same as other sections: opacity 0→1, translateY(150→0)

## Assets
- Work images: `public/images/work/1.webp` through `public/images/work/10.webp`
- Plus icon: `public/images/plus.svg` (appears in the work area)

## Text Content
- H2: "Our Work"
- CTA1: "合作咨询" → /contact
- CTA2: "查看所有案例" → /works

## Responsive Behavior
- **Desktop (1440px):** full-bleed marquee, cards 426×480px
- **Mobile (390px):** marquee still plays, cards scale down or different size
