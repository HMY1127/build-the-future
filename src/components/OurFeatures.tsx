"use client";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useFadeUp } from "@/hooks/useFadeUp";

const cards = [
  { heading: "以业务为核心的设计", body: "我们所做的一切都是为了实现您战略目标，从本质上讲，我们的设计使您的业务成功的有效方式" },
  { heading: "超出客户预期", body: "我们所做的一切都是为了实现您战略目标，从本质上讲，我们的设计使您的业务成功的有效方式" },
  { heading: "深入研究密切沟通", body: "我们所做的一切都是为了实现您战略目标，从本质上讲，我们的设计使您的业务成功的有效方式" },
];

function FeatureCard({ heading, body }: { heading: string; body: string }) {
  return (
    <div
      style={{
        background: "rgb(27, 27, 27)",
        borderRadius: 8,
        padding: "56px 40px 72px",
        flex: 1,
        display: "flex",
        flexDirection: "column",
        gap: 48,
      }}
    >
      <div style={{ width: 64, height: 64, background: "rgba(255,255,255,0.1)", borderRadius: 8 }} />
      <div>
        <h3
          style={{
            fontFamily: "Noto Sans SC",
            fontSize: 24,
            fontWeight: 500,
            color: "white",
            marginBottom: 12,
          }}
        >
          {heading}
        </h3>
        <p
          style={{
            fontSize: 16,
            lineHeight: "24px",
            color: "rgba(255,255,255,0.6)",
            marginBottom: 24,
          }}
        >
          {body}
        </p>
        <Link
          href="/contact"
          style={{ fontSize: 14, color: "white", display: "flex", alignItems: "center", gap: 4 }}
        >
          联系我们
        </Link>
      </div>
    </div>
  );
}

export default function OurFeatures() {
  const ref = useFadeUp();
  return (
    <section
      ref={ref}
      className={cn("fade-up")}
      style={{
        maxWidth: 1200,
        margin: "0 auto",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 40,
      }}
    >
      <h2
        style={{
          fontFamily: "var(--font-heading)",
          fontSize: 64,
          fontWeight: 700,
          lineHeight: "70.4px",
          color: "white",
        }}
      >
        Our features
      </h2>
      <div style={{ display: "flex", flexDirection: "row", gap: 16, width: "100%" }}>
        {cards.map((card) => (
          <FeatureCard key={card.heading} {...card} />
        ))}
      </div>
    </section>
  );
}
