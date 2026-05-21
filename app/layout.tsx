import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "王雅辰｜AI 驱动型新媒体运营",
  description: "王雅辰的新媒体运营个人作品集，展示内容策划、账号增长、达人合作、AI 工作流与自动化能力。"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
