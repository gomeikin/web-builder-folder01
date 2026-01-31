import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { PageTransition } from "@/components/PageTransition";
import { ThemeToggle } from "@/components/ThemeToggle";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "後 明均 | 理科教師・古物収集",
  description: "理科教師・後 明均のポートフォリオサイト。自然科学への探究と古物収集をテーマにした活動を紹介します。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <body className={`${inter.variable} font-sans antialiased text-[var(--foreground)] bg-[var(--background)]`}>
        <PageTransition>
          <header className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 py-6 bg-[var(--background)]/80 backdrop-blur-md border-b border-[var(--border)]">
            <h1 className="text-xl font-bold tracking-[0.2em] font-serif italic text-[var(--primary)] uppercase">Ushiro Akihito</h1>
            <nav className="flex items-center gap-6">
              <ThemeToggle />
            </nav>
          </header>
          <main className="pt-24">
            {children}
          </main>
          <footer className="py-16 px-6 border-t border-[var(--border)] text-center text-sm text-[var(--muted)]">
            <p className="font-serif italic mb-2">In pursuit of science and history.</p>
            <p>© 2026 Akihito Ushiro. All rights reserved.</p>
          </footer>
        </PageTransition>
      </body>
    </html>
  );
}
