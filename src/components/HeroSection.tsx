export default function HeroSection() {
  return (
    <section
      style={{ height: "855px" }}
      className="relative w-full flex flex-col justify-center items-center overflow-hidden bg-black"
    >
      {/* Background video */}
      <video
        className="absolute inset-0 w-full h-full object-cover z-0"
        src="https://videos.pexels.com/video-files/29040258/12554222_2560_1440_30fps.mp4"
        poster="/images/hero-poster.webp"
        autoPlay
        loop
        muted
        playsInline
      />

      {/* Gradient overlay */}
      <div className="gradient-overlay absolute inset-0 z-[1]" />

      {/* Content */}
      <div className="absolute left-[60px] bottom-[180px] z-[2]">
        <h1
          className="font-heading text-white font-bold"
          style={{
            fontSize: "112px",
            lineHeight: "112px",
            letterSpacing: "-4.48px",
          }}
        >
          build the future
          <br />
          with Creght.
        </h1>
        <div
          className="mt-4"
          style={{ fontFamily: '"Noto Sans SC", sans-serif', fontSize: "16px", color: "white" }}
        >
          <p>我们是一个</p>
          <p>集创意、策划、设计、营销于</p>
          <p>一体的创新团队</p>
        </div>
      </div>

      {/* Scroll down indicator */}
      <div className="absolute bottom-[48px] left-[60px] z-[2] flex items-center gap-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/mouse.svg" alt="" width={24} className="animate-bounce" />
        <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.6)" }}>Scroll Down</span>
      </div>
    </section>
  );
}
