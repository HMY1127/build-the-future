# Footer Specification

## Overview
- **Target file:** `src/components/Footer.tsx`
- **Screenshot:** `docs/design-references/desktop-1440-full.png` (bottom)
- **Interaction model:** static (link hover)

## DOM Structure
```
<footer> [full-bleed, height ~534px, flex row centered]
  <div> [inner, maxWidth ~1200px, flex row, space-between]
    <div> [left: logo + copyright]
    <div> [right: contact info + address + social icons]
      <div> [contact row: email + wechat]
      <div> [address row: phone + address + social icons]
```

## Computed Styles

### Footer outer
- width: 1425px; height: ~534px
- display: flex; flexDirection: row; justifyContent: center; alignItems: center
- backgroundColor: rgb(0,0,0) [black, same as page bg]
- borderTop: 1px solid rgba(255,255,255,0.1) — likely

### Left column
- display: flex; flexDirection: column; gap: 24px

### Logo (image)
- public/images/logo.svg
- Same logo as nav

### Copyright text
- "Copyright -2024creght.com"
- font-size: 12px; color: rgba(255,255,255,0.4)

### Right side layout
- display: flex; flexDirection: column; gap: 40px

### Contact row (flex row, gap ~60px)
- **Email block:**
  - Label: "业务邮箱" (font-size: 12px, color: rgba(255,255,255,0.4))
  - Value: "business@creght.com" (font-size: 14px, color: white)
- **WeChat block:**
  - Label: "业务联系（微信）" (font-size: 12px, color: rgba(255,255,255,0.4))
  - Value: "creght888" (font-size: 14px, color: white)

### Address row
- Phone: "028-80808080" (font-size: ~18px, color: white)
- Address CN: "成都市天府广场88号#808" (font-size: 14px, color: rgba(255,255,255,0.6))
- Address EN: "#808.NO.88 Tiianfu Guangchang.Chengdu.China" (font-size: 12px, color: rgba(255,255,255,0.4))
- Social icons row: X/Twitter, one more icon, another icon
  - X icon: <a href="//x.com"><img /></a>
  - 2 more social imgs (empty src — lazily loaded; may be placeholder circles)

## States & Behaviors
- Link hover: opacity 1 → 0.7, transition: 0.2s

## Assets
- Logo: `public/images/logo.svg`
- Social icon (X): loaded from CDN (small img, may need to use SVG placeholder)

## Text Content (verbatim)
- Copyright: "Copyright -2024creght.com"
- Email label: "业务邮箱"
- Email: "business@creght.com"
- WeChat label: "业务联系（微信）"
- WeChat: "creght888"
- Phone: "028-80808080"
- Address CN: "成都市天府广场88号#808"
- Address EN: "#808.NO.88 Tiianfu Guangchang.Chengdu.China"
- Footer link: logo links to /

## Responsive Behavior
- **Desktop (1440px):** two-column layout as described
- **Mobile (390px):** stacked single-column, separate mobile component
