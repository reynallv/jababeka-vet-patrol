import type { Metadata } from "next";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";

export const metadata: Metadata = {
  title: "Jababeka Vet Patrol Express | Klinik Hewan, Pet Grooming & Pet Hotel Cikarang",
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
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,500&family=Manrope:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-[#0D8A7B]/20 selection:text-[#13201C]">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
