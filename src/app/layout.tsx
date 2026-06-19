import type { Metadata } from "next";
import { Noto_Sans_SC, Afacad } from "next/font/google";
import "./globals.css";

const notoSansSC = Noto_Sans_SC({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

const afacad = Afacad({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "首页 - 模版",
  description: "致力于为国内外品牌和企业提供极致的数字创意服务",
  icons: { icon: "/seo/favicon.webp", apple: "/seo/favicon.webp" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN" className={`${notoSansSC.variable} ${afacad.variable}`}>
      <body className="min-h-screen bg-black text-white font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
