import type { Metadata } from "next";
import { Noto_Sans_KR, Noto_Serif_KR } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const notoSans = Noto_Sans_KR({
  variable: "--font-noto-kr",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "900"],
  display: "swap",
});

const notoSerif = Noto_Serif_KR({
  variable: "--font-serif-kr",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${site.brand} | ${site.tagline}`,
  description: `${site.addressShort}. 1:1 맞춤 필라테스로 체형 교정부터 재활까지. 첫 체험 ${site.brand}에서 시작하세요.`,
  openGraph: {
    title: `${site.brand} | ${site.tagline}`,
    description: `${site.addressShort}. 1:1 맞춤 필라테스 스튜디오.`,
    type: "website",
    locale: "ko_KR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${notoSans.variable} ${notoSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-void text-cream">
        {children}
      </body>
    </html>
  );
}
