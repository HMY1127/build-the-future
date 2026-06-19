# NewsSection Specification

## Overview
- **Target file:** `src/components/NewsSection.tsx`
- **Screenshot:** `docs/design-references/desktop-1440-full.png`
- **Interaction model:** static (link hover)

## DOM Structure
```
<section> [maxWidth 1200px, column, gap 60px]
  <div> [header row: H2 + "更多新闻" link]
  <div> [news list, flex column, gap 56px]
    <NewsItem /> × 3
```

## Computed Styles

### Section container
- maxWidth: 1200px; width: 1200px; height: ~832px
- display: flex; flexDirection: column; alignItems: center; gap: 60px

### Header row
- display: flex; flexDirection: row; justifyContent: space-between; width: 1200px

### H2
- font-family: Afacad; font-size: 64px; font-weight: 700; line-height: 70.4px; color: white

### "更多新闻" link
- font-size: 16px; color: rgba(255,255,255,0.7); text-decoration: underline or hover underline
- href: /news

### News list
- display: flex; flexDirection: column; gap: 56px; width: 1200px

## NewsItem (each of 3)
```
<a href="/news/[id]">
  <div> [content: headline + excerpt]
  <div> [date info: day number + year.month]
```

### Item link
- display: flex; flexDirection: row; justifyContent: space-between; alignItems: flex-start
- width: 1200px; padding: 24px 0 (borderBottom separates items)
- borderBottom: 1px solid rgba(255,255,255,0.12) — estimated from general border color
- cursor: pointer; color: white; text-decoration: none

### Headline text
- font-family: Noto Sans SC; font-size: ~18-20px; font-weight: 500; color: white
- maxLines: 1

### Excerpt text
- font-size: 14px; color: rgba(255,255,255,0.6); line-height: 22px

### Date block (right side)
- "31" large number: font-size: ~32px; font-family: Afacad; color: white
- "2024.10" small text: font-size: 12px; color: rgba(255,255,255,0.6)

### Hover state
- text-decoration: underline or opacity change on hover

## States & Behaviors
- **Hover:** link opacity 1 → 0.8 or underline appears, transition: 0.2s

## Text Content (verbatim)

### Item 1 (href: /news/nv)
- Headline: "符号主义擅长知识推理、联结主义擅长知识建模、行为主义擅长感知+行动"
- Excerpt: "合作出现的这种自适应机制。但是限于时代和科技发展，行为主义直到上世纪末，随着智能控制与机器人逐渐兴起才引起重视"
- Day: "31"; Date: "2024.10"

### Item 2 (href: /news/nu)
- Headline: "多种 AIGC 技术相关的专业名词（如深度学习、神经网络、生成式对抗网络等）"
- Excerpt: "虽然此时图灵已经从理论角度给出了机器拥有智能的可能性，但 AI 正式发展成一门专业学科则是在 1956 年的达特茅斯会议，在这次会议上"
- Day: "31"; Date: "2024.10"

### Item 3 (href: /news/nt)
- Headline: "即将一种模态的内容转换成另一种模态，例如将文本描述转换为图像"
- Excerpt: "应用层则是在文本、音频、图像、视频四类模态的基础上，发展出了策略生成和跨模态生成，并在金融、数据分析、设计等多个行业实现了商业应用"
- Day: "31"; Date: "2024.10"

## Responsive Behavior
- **Desktop (1440px):** 1200px max, items full-width row layout
- **Mobile (390px):** full width, items may stack differently
