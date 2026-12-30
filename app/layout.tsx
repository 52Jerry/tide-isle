import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "潮汐岛 · Tide Isle",
  description: "在海风里的小岛散步，收好属于自己的漫游记录。",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">{children}</body>
    </html>
  );
}
