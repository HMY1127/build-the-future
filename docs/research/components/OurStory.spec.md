# OurStory Specification

## Overview
- **Target file:** `src/components/OurStory.tsx`
- **Screenshot:** `docs/design-references/desktop-1440-full.png`
- **Interaction model:** scroll-driven (fade-up IntersectionObserver)

## DOM Structure
```
<section> [maxWidth 1200px, centered, column, gap 60px, fade-up on scroll]
  <div> [top row: H2 + body text + "查看更多" link]
  <div> [video element: 1200px × 803px, autoplay loop muted]
```

## Computed Styles

### Section container
- maxWidth: 1200px; width: 1200px; height: ~1056px
- display: flex; flexDirection: column; justifyContent: center; alignItems: center; gap: 60px
- position: relative
- **Fade-up animation:** initial opacity: 0, transform: translateY(150px)
- When visible: opacity: 1, transform: translateY(0)
- Transition: opacity 0.7s ease-out, transform 0.7s ease-out

### Top content row
- display: flex; flexDirection: row; gap: 60px; width: 1200px; height: ~193px
- alignItems: flex-start

### H2 heading
- font-family: Afacad (var(--font-heading)); font-size: 64px; font-weight: 700
- line-height: 70.4px; color: rgb(255,255,255)
- width: ~456px

### Body text (H3 used as body paragraph)
- font-size: ~20px or 16px; color: rgb(255,255,255) or rgba(255,255,255,0.7)
- The long text about services

### "查看更多" link
- display: flex; alignItems: center; gap: 8px
- color: white; text-decoration: none
- href: /about
- Arrow icon: public/images/arrow.svg (Group 26)

### Video
- width: 1200px; height: 803px
- objectFit: cover; borderRadius: maybe none
- src: https://videos.pexels.com/video-files/10613972/10613972-hd_1920_1080_24fps.mp4
- poster: /images/story-poster.jpg
- autoPlay loop muted playsInline
- **Also has fade-up animation** (separate from section — it's the second child)

## States & Behaviors

### Scroll fade-up
- Both the text row AND the video fade up independently
- Text row: className="fade-up" → "fade-up visible" when IntersectionObserver fires
- Video: same treatment
- Trigger: element enters viewport (threshold ~0.1)

## Assets
- Video: `https://videos.pexels.com/video-files/10613972/10613972-hd_1920_1080_24fps.mp4`
- Poster: `public/images/story-poster.jpg`
- Arrow icon: `public/images/arrow.svg`

## Text Content (verbatim)
- H2: "Our Story"
- Body: "致力于为国内外品牌和企业提供极致的数字创意服务，为重塑新一代互联网用户体验，我们的奇思妙想帮助企业率先触摸未来。我们的工作永远以客户为中心，从策略、创意、设计，到可扩展的品牌数字化、商务、移动和数字平台，我们愿始终于合作客户并肩作战，联合创新，共同实现价值。"
- Link: "查看更多" → /about

## Responsive Behavior
- **Desktop (1440px):** row layout, 1200px max, video 803px tall
- **Mobile (390px):** column layout, full width, video full width shorter
