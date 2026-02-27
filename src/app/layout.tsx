import type { Metadata, Viewport } from "next";
import { Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { BottomNav } from "@/components/layout/BottomNav";
import { ServiceWorkerRegistrar } from "@/components/common/ServiceWorkerRegistrar";
import { PWAInstallPrompt } from "@/components/common/PWAInstallPrompt";

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  variable: "--font-noto-sans-jp",
});

export const metadata: Metadata = {
  title: "ビジネス思考トレーニング",
  description: "ニュース記事を分析してビジネス思考力を鍛えるアプリ",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Biz思考",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={`${notoSansJP.variable} font-sans antialiased bg-gray-50 text-gray-900`}>
        <div className="min-h-screen flex flex-col max-w-lg mx-auto bg-white shadow-sm">
          <Header />
          <ServiceWorkerRegistrar />
          <PWAInstallPrompt />
          <main className="flex-1 pb-20">
            {children}
          </main>
          <BottomNav />
        </div>
      </body>
    </html>
  );
}
