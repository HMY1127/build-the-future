"use client";
import { useState } from "react";
import Link from "next/link";

const services = [
  { num: "01/", title: "广告创意策划", desc: "支持的，并且我们推荐你这样做，当你需要升级时我们会为你按天折算需要支付的费用。", img: "/images/services/1.webp" },
  { num: "02/", title: "品牌官网设计", desc: "支持的，并且我们推荐你这样做，当你需要升级时我们会为你按天折算需要支付的费用。", img: "/images/services/2.webp" },
  { num: "03/", title: "品牌策划",     desc: "支持的，并且我们推荐你这样做，当你需要升级时我们会为你按天折算需要支付的费用。", img: "/images/services/3.webp" },
  { num: "04/", title: "用户体验设计", desc: "支持的，并且我们推荐你这样做，当你需要升级时我们会为你按天折算需要支付的费用。", img: "/images/services/4.webp" },
];

export default function OurServices() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section style={{ maxWidth: 1200, margin: "0 auto", width: "100%", display: "flex", flexDirection: "column", gap: 60 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2 style={{ fontFamily: "var(--font-heading)", fontSize: 64, fontWeight: 700, lineHeight: "70.4px", color: "white", margin: 0 }}>
          Our Services
        </h2>
        <Link href="/contact" style={{ padding: "16px 32px", background: "white", color: "black", fontSize: 16, borderRadius: 4, textDecoration: "none" }}>
          合作咨询
        </Link>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        {services.map((svc, i) => {
          const active = hovered === i;
          return (
            <div
              key={i}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{ borderTop: "1px solid rgb(54,54,54)", cursor: "pointer", position: "relative", overflow: "hidden" }}
            >
              {/* Background image — absolute, only visible when active */}
              <img
                src={svc.img}
                alt=""
                style={{
                  position: "absolute", inset: 0, width: "100%", height: "100%",
                  objectFit: "cover", display: "block",
                  opacity: active ? 1 : 0, transition: "opacity 0.3s ease",
                }}
              />
              {/* Gradient overlay */}
              <div style={{
                position: "absolute", inset: 0,
                background: "linear-gradient(rgba(66,68,90,0) 0%, rgba(0,0,0,0.65) 100%)",
                opacity: active ? 1 : 0, transition: "opacity 0.3s ease",
              }} />

              {/* Foreground — always in flow, title never moves */}
              <div style={{ position: "relative", zIndex: 1, display: "flex", justifyContent: "space-between", alignItems: "flex-start", padding: "16px 24px 16px 24px" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <span style={{ fontSize: 16, color: "rgba(255,255,255,0.5)", lineHeight: "28.8px" }}>{svc.num}</span>
                  <span style={{ fontFamily: "var(--font-heading)", fontSize: 32, fontWeight: 700, color: "white", lineHeight: "43.2px" }}>
                    {svc.title}
                  </span>
                  {/* Description expands below title — only in flow when active */}
                  <p style={{
                    fontSize: 14, color: "rgba(255,255,255,0.85)", margin: "8px 0 0",
                    maxHeight: active ? 60 : 0, overflow: "hidden",
                    transition: "max-height 0.3s ease", lineHeight: "22px",
                  }}>
                    {svc.desc}
                  </p>
                </div>
                <div style={{
                  width: 32, height: 32, borderRadius: "50%",
                  border: "1px solid rgba(255,255,255,0.35)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "white", fontSize: 16, flexShrink: 0, marginTop: 16,
                  opacity: active ? 0 : 1, transition: "opacity 0.3s ease",
                }}>
                  +
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
