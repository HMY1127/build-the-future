import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer style={{ width: "100%", padding: "80px 0", borderTop: "1px solid rgba(255,255,255,0.1)", display: "flex", justifyContent: "center" }}>
      <div style={{ maxWidth: "1200px", width: "100%", padding: "0", display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start" }}>
        {/* Left column */}
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <Link href="/">
            <Image src="/images/logo.svg" width={138} height={45} alt="Creght" />
          </Link>
          <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.4)", margin: 0 }}>
            Copyright -2024creght.com
          </p>
        </div>

        {/* Right column */}
        <div style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
          {/* Contact row */}
          <div style={{ display: "flex", flexDirection: "row", gap: "60px" }}>
            <div>
              <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.4)", margin: "0 0 4px 0" }}>业务邮箱</p>
              <p style={{ fontSize: "14px", color: "white", margin: 0 }}>business@creght.com</p>
            </div>
            <div>
              <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.4)", margin: "0 0 4px 0" }}>业务联系（微信）</p>
              <p style={{ fontSize: "14px", color: "white", margin: 0 }}>creght888</p>
            </div>
          </div>

          {/* Address row */}
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <p style={{ fontSize: "24px", fontFamily: "var(--font-heading)", fontWeight: 700, color: "white", margin: 0 }}>
              028-80808080
            </p>
            <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.6)", margin: 0 }}>
              成都市天府广场88号#808
            </p>
            <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.4)", margin: 0 }}>
              #808.NO.88 Tiianfu Guangchang.Chengdu.China
            </p>
            {/* Social icons */}
            <div style={{ display: "flex", flexDirection: "row", gap: "12px", marginTop: "4px" }}>
              <a href="//x.com" aria-label="X / Twitter" style={{ color: "white", textDecoration: "none", width: "32px", height: "32px", borderRadius: "50%", border: "1px solid rgba(255,255,255,0.3)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px", fontWeight: 700 }}>
                X
              </a>
              <span aria-hidden style={{ width: "32px", height: "32px", borderRadius: "50%", border: "1px solid rgba(255,255,255,0.3)", display: "inline-block" }} />
              <span aria-hidden style={{ width: "32px", height: "32px", borderRadius: "50%", border: "1px solid rgba(255,255,255,0.3)", display: "inline-block" }} />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
