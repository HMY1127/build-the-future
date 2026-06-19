"use client";
import { useFadeUp } from "@/hooks/useFadeUp";
import Link from "next/link";

const images = [1,2,3,4,5,6,7,8,9,10].map(n => `/images/work/${n}.webp`);
const doubled = [...images, ...images];

function MarqueeRow({ direction }: { direction: "left" | "right" }) {
  return (
    <div
      className="w-full overflow-hidden"
      onMouseEnter={e => {
        const t = e.currentTarget.querySelector<HTMLElement>(".mq");
        if (t) t.style.animationPlayState = "paused";
      }}
      onMouseLeave={e => {
        const t = e.currentTarget.querySelector<HTMLElement>(".mq");
        if (t) t.style.animationPlayState = "running";
      }}
    >
      <div
        className={`mq ${direction === "left" ? "marquee-left" : "marquee-right"}`}
        style={{ display: "flex", gap: 32 }}
      >
        {doubled.map((src, i) => (
          <div key={i} style={{ flexShrink: 0, width: 426, height: 480, borderRadius: 16, overflow: "hidden" }}>
            <img src={src} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function OurWork() {
  const ref = useFadeUp();
  return (
    <section ref={ref} className="fade-up" style={{ width: "100%", display: "flex", flexDirection: "column", alignItems: "center", gap: 60, padding: "120px 0" }}>
      <h2 style={{ fontFamily: "var(--font-heading)", fontSize: 64, fontWeight: 700, color: "white", alignSelf: "flex-start", paddingLeft: "calc((100% - 1200px) / 2)", margin: 0 }}>
        Our Work
      </h2>
      <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 32 }}>
        <MarqueeRow direction="right" />
        <MarqueeRow direction="left" />
      </div>
      <div style={{ display: "flex", gap: 16, alignItems: "center", padding: "0 calc((100% - 1200px) / 2)", width: "100%" }}>
        <Link href="/contact" style={{ padding: "14px 28px", background: "white", color: "black", borderRadius: 4, textDecoration: "none" }}>合作咨询</Link>
        <Link href="/works" style={{ color: "white", textDecoration: "underline", fontSize: 16 }}>查看所有案例</Link>
      </div>
    </section>
  );
}
