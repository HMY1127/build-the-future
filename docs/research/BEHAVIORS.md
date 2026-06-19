# Behaviors — oc2wp6b7n7te.site.creght.com

## Global Scroll Animations (IntersectionObserver)

**Trigger mechanism:** JS IntersectionObserver. When element enters viewport, `.weave-hidden` class is retained but inline styles change.

**State A (off-screen):**
- `opacity: 0`
- `transform: matrix(1, 0, 0, 1, 0, 150)` → `translateY(150px)`
- `transition: all` (platform adds duration/easing via JS)

**State B (visible):**
- `opacity: 1`
- `transform: matrix(1, 0, 0, 1, 0, 0)` → `translateY(0)`

**Affected elements:** Our Story content, video, Our Features section, Services header, Services list, Our Work section, News section, and the loop/marquee inside Our Work.

**Implementation approach for clone:**
```typescript
// Use IntersectionObserver with a ref
useEffect(() => {
  const observer = new IntersectionObserver(
    (entries) => entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
      }
    }),
    { threshold: 0.1 }
  );
  // observe all fade-up elements
}, []);
```

Or use a shared `useFadeUp` hook with Tailwind transition classes:
```
initial: opacity-0 translate-y-[150px] transition-all duration-700 ease-out
visible: opacity-100 translate-y-0
```

---

## Navbar — Scroll Behavior
- **Position:** `sticky; top: 0; z-index: 10`
- **Background:** transparent at all times (rgba(0,0,0,0))
- No scroll-triggered appearance change detected (stays transparent)

## Navbar — Click (Hamburger)
- Desktop: hamburger icon opens a full-screen fixed overlay (`overlay-hide` → visible)
- Nav overlay items: Home, Work, News (links)
- **INTERACTION MODEL:** click-driven

## Hero Section
- **Video:** `<video autoplay loop muted playsinline>` with `object-fit: cover`
- Video fills full hero container (1440×855px)
- Gradient overlay on top: `linear-gradient(rgba(66, 68, 90, 0) 0%, rgb(0, 0, 0) 100%)`
- H1 text + subtitle on top of video
- Scroll Down icon (mouse SVG) animates — CSS animation (bouncing/pulsing)
- **INTERACTION MODEL:** time-driven (video plays, possibly scroll-down animation)

## Our Work — Horizontal Marquee
- Inner container: 2258px wide (much wider than viewport)
- Cards: 426×480px each, `borderRadius: 16px`, `overflow: hidden`
- 10 unique portfolio images (1.png–10.png from CDN) + duplicates for seamless loop
- **INTERACTION MODEL:** time-driven (CSS animation marquee, infinite horizontal scroll)
- Animation: `animation: marquee linear infinite`
- Direction: left (images move from right to left)
- There are TWO rows: one moves left at different speed or same (staggered look)

## Our Services — Accordion
- 4 service items, each `cursor: pointer`
- Click to expand/collapse item description
- **INTERACTION MODEL:** click-driven
- Each item has: number (01/, 02/, 03/, 04/), title (h5), description text
- Description text hidden by default (height: 0 or display: none → expands on click)

## Responsive Behavior

### Desktop (1440px)
- Full layout as described
- Section dividers visible
- Navigation: logo left, hamburger right

### Mobile (390px)
- Section dividers hidden (`hide-mobile` class)
- Hero: full width, text scales down
- Features: single column
- Services: simplified layout
- Separate mobile nav component loads
- Footer: simplified mobile layout

### Breakpoints observed
- Mobile breakpoint: ~768px (hide-mobile applies)
- Tablet breakpoint: ~1024px (hide-tablet applies)
