# OurFeatures Specification

## Overview
- **Target file:** `src/components/OurFeatures.tsx`
- **Screenshot:** `docs/design-references/desktop-1440-full.png`
- **Interaction model:** scroll-driven (fade-up IntersectionObserver)

## DOM Structure
```
<section> [maxWidth 1200px, column, gap 40px, fade-up on scroll]
  <h2> "Our features"
  <div> [cards row, flex row, gap 16px]
    <FeatureCard /> × 3
```

## Computed Styles

### Section container
- maxWidth: 1200px; width: 1200px; height: ~675px
- display: flex; flexDirection: column; justifyContent: center; alignItems: center; gap: 40px
- **Fade-up animation:** opacity: 0, transform: translateY(150px) → opacity:1, translateY(0)

### H2
- font-family: Afacad; font-size: 64px; font-weight: 700; line-height: 70.4px
- color: rgb(255,255,255)

### Cards row
- display: flex; flexDirection: row; gap: 16px; width: 1200px

## Feature Card (each of 3)
- **Background:** rgb(27, 27, 27) — dark near-black
- **Border radius:** 8px
- **Padding:** 56px 40px 72px
- **Width:** 368px; height: ~421px
- **Gap (internal):** 48px between icon and text block

### Card icon area
- width: 64px; height: 64px
- Contains an SVG icon (different per card — from inline SVGs on page)

### Card heading (h3)
- font-family: Noto Sans SC; font-size: ~24px; font-weight: 500; color: white

### Card body text
- font-size: 16px; color: rgba(255,255,255,0.7); line-height: 24px

### Card CTA link
- "联系我们" → /contact
- display: flex; alignItems: center; gap: 4px
- color: white; font-size: 14px

## States & Behaviors

### Scroll fade-up
- Entire section fades up
- Trigger: IntersectionObserver threshold ~0.1
- Class approach: `fade-up` → `fade-up visible`

## Assets
- Icons in cards: inline SVGs (24 SVGs total on page — need to extract specific card icons)
- Note: cards contain SVG icons, use placeholder squares or download from page

## Text Content (verbatim)
### Card 1
- Heading: "以业务为核心的设计"
- Body: "我们所做的一切都是为了实现您战略目标，从本质上讲，我们的设计使您的业务成功的有效方式"
- Link: "联系我们" → /contact

### Card 2
- Heading: "超出客户预期"
- Body: "我们所做的一切都是为了实现您战略目标，从本质上讲，我们的设计使您的业务成功的有效方式"
- Link: "联系我们" → /contact

### Card 3
- Heading: "深入研究密切沟通"
- Body: "我们所做的一切都是为了实现您战略目标，从本质上讲，我们的设计使您的业务成功的有效方式"
- Link: "联系我们" → /contact

## Responsive Behavior
- **Desktop (1440px):** 3 cards in a row
- **Mobile (390px):** single column stack
