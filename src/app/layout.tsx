import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Providers from "@/components/providers";

const inter = Inter({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Swayam",
  description: "AI Crisis Intelligence Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body 
        className={`${inter.className} min-h-screen bg-app-surface antialiased selection:bg-app-accent selection:text-white`}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
