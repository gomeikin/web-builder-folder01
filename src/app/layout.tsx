import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { PageTransition } from "@/components/PageTransition";
import { ThemeToggle } from "@/components/ThemeToggle";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "山田太郎 | ポートフォリオ",
  description: "教師・山田太郎の自己紹介ポートフォリオサイトです。読書と旅行が趣味です。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased text-neutral-900 dark:text-neutral-100 bg-white dark:bg-neutral-950`}>
        <PageTransition>
          <header className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 py-4 bg-white/80 dark:bg-neutral-950/80 backdrop-blur-md border-b border-neutral-100 dark:border-neutral-900">
            <h1 className="text-xl font-bold tracking-tighter">TARO YAMADA</h1>
            <nav className="flex items-center gap-6">
              <ThemeToggle />
            </nav>
          </header>
          <main className="pt-20">
            {children}
          </main>
          <footer className="py-12 px-6 border-t border-neutral-100 dark:border-neutral-900 text-center text-sm text-neutral-500">
            <p>© 2026 Taro Yamada. All rights reserved.</p>
          </footer>
        </PageTransition>
      </body>
    </html>
  );
}
