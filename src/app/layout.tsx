import type { Metadata } from "next";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";

export const metadata: Metadata = {
  title: "Jababeka Vet Patrol Express — Klinik Hewan, Pet Grooming & Pet Hotel Cikarang",
  description:
    "Klinik dokter hewan, pet grooming lembut, vaksinasi, steril, dan pet hotel bersih di Ruko Monaco, Jl. Sport City No. 23, Jababeka, Cikarang.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700;12..96,800&family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-[#0D8A7B]/20 selection:text-[#13201C]">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
