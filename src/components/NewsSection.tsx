import Link from "next/link";

const news = [
  {
    href: "/news/nv",
    headline: "符号主义擅长知识推理、联结主义擅长知识建模、行为主义擅长感知+行动",
    excerpt: "合作出现的这种自适应机制。但是限于时代和科技发展，行为主义直到上世纪末，随着智能控制与机器人逐渐兴起才引起重视",
    day: "31",
    date: "2024.10",
  },
  {
    href: "/news/nu",
    headline: "多种 AIGC 技术相关的专业名词（如深度学习、神经网络、生成式对抗网络等）",
    excerpt: "虽然此时图灵已经从理论角度给出了机器拥有智能的可能性，但 AI 正式发展成一门专业学科则是在 1956 年的达特茅斯会议，在这次会议上",
    day: "31",
    date: "2024.10",
  },
  {
    href: "/news/nt",
    headline: "即将一种模态的内容转换成另一种模态，例如将文本描述转换为图像",
    excerpt: "应用层则是在文本、音频、图像、视频四类模态的基础上，发展出了策略生成和跨模态生成，并在金融、数据分析、设计等多个行业实现了商业应用",
    day: "31",
    date: "2024.10",
  },
];

export default function NewsSection() {
  return (
    <section
      style={{
        maxWidth: "1200px",
        margin: "0 auto",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "60px",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "baseline",
          width: "100%",
        }}
      >
        <h2
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "64px",
            fontWeight: 700,
            color: "white",
            margin: 0,
          }}
        >
          News
        </h2>
        <Link
          href="/news"
          style={{
            color: "rgba(255,255,255,0.6)",
            fontSize: "14px",
            textDecoration: "underline",
          }}
        >
          更多新闻
        </Link>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "56px",
          width: "100%",
        }}
      >
        {news.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            style={{
              display: "flex",
              flexDirection: "row",
              justifyContent: "space-between",
              padding: "32px 0",
              borderBottom: "1px solid rgba(255,255,255,0.12)",
              color: "white",
              textDecoration: "none",
              cursor: "pointer",
            }}
          >
            <div style={{ flex: 1, maxWidth: "80%" }}>
              <p
                style={{
                  fontSize: "18px",
                  fontWeight: 500,
                  color: "white",
                  margin: "0 0 12px 0",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {item.headline}
              </p>
              <p
                style={{
                  fontSize: "14px",
                  color: "rgba(255,255,255,0.6)",
                  lineHeight: "22px",
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                  overflow: "hidden",
                  margin: 0,
                } as React.CSSProperties}
              >
                {item.excerpt}
              </p>
              <span
                style={{
                  fontSize: "13px",
                  color: "rgba(255,255,255,0.4)",
                  marginTop: "16px",
                  display: "block",
                }}
              >
                查看详情
              </span>
            </div>

            <div style={{ flexShrink: 0, textAlign: "right" }}>
              <p
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "40px",
                  fontWeight: 700,
                  color: "white",
                  margin: 0,
                }}
              >
                {item.day}
              </p>
              <p
                style={{
                  fontSize: "12px",
                  color: "rgba(255,255,255,0.5)",
                  margin: "4px 0 0 0",
                }}
              >
                {item.date}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
