import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "短链平台",
  description: "基于 Next.js 的短链生成平台",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="antialiased bg-gray-50">
        {children}
      </body>
    </html>
  );
}
