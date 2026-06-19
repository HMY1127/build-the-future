"use client";

import Link from "next/link";
import { useFadeUp } from "../hooks/useFadeUp";

export default function OurStory() {
  const topRef = useFadeUp();
  const videoRef = useFadeUp<HTMLVideoElement>();

  return (
    <div>
      <section
        style={{
          maxWidth: 1200,
          width: "100%",
          margin: "0 auto",
          padding: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 60,
        }}
      >
        <div
          className="fade-up"
          ref={topRef}
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "flex-start",
            gap: 60,
            width: "100%",
          }}
        >
          <h2
            style={{
              flexShrink: 0,
              width: 456,
              fontFamily: "var(--font-heading)",
              fontSize: 64,
              fontWeight: 700,
              lineHeight: "70.4px",
              color: "white",
              margin: 0,
            }}
          >
            Our Story
          </h2>
          <div>
            <p
              style={{
                fontSize: 16,
                lineHeight: "24px",
                color: "rgba(255,255,255,0.7)",
                margin: 0,
              }}
            >
              致力于为国内外品牌和企业提供极致的数字创意服务，为重塑新一代互联网用户体验，我们的奇思妙想帮助企业率先触摸未来。我们的工作永远以客户为中心，从策略、创意、设计，到可扩展的品牌数字化、商务、移动和数字平台，我们愿始终于合作客户并肩作战，联合创新，共同实现价值。
            </p>
            <Link
              href="/about"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                color: "white",
                textDecoration: "none",
                marginTop: 24,
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/arrow.svg" width={16} height={16} alt="" />
              <span style={{ fontSize: 14 }}>查看更多</span>
            </Link>
          </div>
        </div>

        <video
          className="fade-up"
          ref={videoRef}
          src="https://videos.pexels.com/video-files/10613972/10613972-hd_1920_1080_24fps.mp4"
          poster="/images/story-poster.jpg"
          autoPlay
          loop
          muted
          playsInline
          style={{ width: "100%", height: 803, objectFit: "cover" }}
        />
      </section>
    </div>
  );
}
