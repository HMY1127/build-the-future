# SectionDivider Specification

## Overview
- **Target file:** `src/components/SectionDivider.tsx`
- **Screenshot:** `docs/design-references/desktop-1440-full.png`
- **Interaction model:** static
- **Props:** `number: string` (e.g. "01"), `label: string` (e.g. "Our Story")

## DOM Structure
```
<div> [outer, full-width, 320px tall, hide on mobile]
  <div> [inner, flex row, alignItems center, gap 27px, maxWidth ~1200px centered]
    <span> [number text, e.g. "01"]
    <div> [label container, position absolute, borderBottom 1px solid rgb(54,54,54), width ~712px]
      <span> [label text, e.g. "Our Story"]
```

## Computed Styles

### Outer container
- width: 1425px; height: 320px
- display: flex; flexDirection: row; alignItems: center
- position: relative
- hide-mobile: display none below ~768px

### Inner row
- width: 1200px; height: ~85px
- display: flex; flexDirection: row; alignItems: center; gap: 27px
- position: relative

### Number text
- font-family: "Noto Sans SC"; fontSize: 16px; fontWeight: 400
- color: rgb(0, 0, 0) [NOTE: body color is black but background is black too — likely white]
- Actually check: section bg is black, text must be white. color: rgb(255,255,255)

### Label container
- position: absolute
- width: 712.5px; height: 39px
- borderBottom: 1px solid rgb(54, 54, 54)
- display: block

### Label text
- font-family: "Noto Sans SC"; fontSize: 16px; fontWeight: 400
- color: white

## States & Behaviors
- Static — no hover, no animation

## Text Content
- Numbers: "01", "02", "03", "04", "05"
- Labels: "Our Story", "Our Feature", "Our Services", "Our Work", "News"

## Responsive Behavior
- **Desktop:** visible
- **Mobile/Tablet:** hidden (`display: none`)
