import type { Metadata } from "next";
import { Noto_Sans_Myanmar } from "next/font/google";
import "./globals.css";

const notoMyanmar = Noto_Sans_Myanmar({
  subsets: ["myanmar"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "MyanmarWord - မြန်မာစကားလုံးများ",
  description:
    "Browse and search Myanmar words by part of speech. မြန်မာစကားလုံးများကို ဝါစင်္ဂအလိုက် ရှာဖွေကြည့်ရှုနိုင်ပါသည်။",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="my">
      <body className={notoMyanmar.className}>{children}</body>
    </html>
  );
}
