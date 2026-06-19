# OurServices Specification

## Overview
- **Target file:** `src/components/OurServices.tsx`
- **Screenshot:** `docs/design-references/desktop-1440-full.png`
- **Interaction model:** click-driven (accordion expand/collapse)

## DOM Structure
```
<section> [maxWidth 1200px, column, gap 60px]
  <div> [header row: H2 + "合作咨询" CTA button]
  <div> [service list, column]
    <ServiceItem /> × 4
```

## Computed Styles

### Section
- maxWidth: 1200px; width: 1200px; height: ~838px
- display: flex; flexDirection: column; alignItems: center; gap: 60px

### Header row
- display: flex; flexDirection: row; justifyContent: space-between; alignItems: center
- width: 1200px

### H2
- font-family: Afacad; font-size: 64px; font-weight: 700; line-height: 70.4px; color: white

### CTA Button "合作咨询"
- display: flex; alignItems: center; justifyContent: center
- width: 128px; height: 51px; padding: 16px 32px
- backgroundColor: rgb(255,255,255)
- color: rgb(0,0,0); font-family: Noto Sans SC; font-size: 16px
- cursor: pointer; borderRadius: maybe 4px
- href: /contact

### Service list
- display: flex; flexDirection: column; width: 1200px; height: ~708px

## ServiceItem (each of 4)
```
<div> [row, full-width, cursor pointer, padding top/bottom, borderTop 1px solid rgb(54,54,54)]
  <div> [left: number + title row]
    <span> number (01/, 02/, 03/, 04/)
    <h5> title
  <div> [right: description text — hidden initially, expands on click]
```

### Service item row
- display: flex; flexDirection: row; cursor: pointer
- borderTop: 1px solid rgb(54, 54, 54)
- paddingTop: ~24px; paddingBottom: ~24px

### Number text
- font-family: Afacad; font-size: ~14px; color: rgba(255,255,255,0.5)

### Item title (h5)
- font-family: Noto Sans SC; font-size: ~20px; font-weight: 500; color: white

### Description (collapsed state)
- display: none / height: 0 (hidden by default)
- font-size: 16px; color: rgba(255,255,255,0.7)
- On click: expands with transition

## States & Behaviors

### Accordion expand
- **Trigger:** click on service item row
- **State A:** description hidden (height: 0 or display: none)
- **State B:** description visible, item expands
- **Transition:** height transition or opacity transition ~0.3s ease
- Only one item open at a time (or toggles)

## Text Content (verbatim)

### Item 1
- Number: "01/"
- Title: "广告创意策划"
- Description: "支持的，并且我们推荐你这样做，当你需要升级时我们会为你按天折算需要支付的费用。"

### Item 2
- Number: "02/"
- Title: "品牌官网设计"
- Description: "支持的，并且我们推荐你这样做，当你需要升级时我们会为你按天折算需要支付的费用。"

### Item 3
- Number: "03/"
- Title: "品牌策划"
- Description: "支持的，并且我们推荐你这样做，当你需要升级时我们会为你按天折算需要支付的费用。"

### Item 4
- Number: "04/"
- Title: "用户体验设计"
- Description: "支持的，并且我们推荐你这样做，当你需要升级时我们会为你按天折算需要支付的费用。"

## Responsive Behavior
- **Desktop (1440px):** full 1200px width, accordion items horizontal
- **Mobile (390px):** full width, items stack, simplified layout
