import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Casco Dentar — abonament stomatologic tip «casco»",
  description:
    "Abonament stomatologic tip «casco», cu cost predictibil și acoperire extinsă. 80 lei/abonat/lună. Perioadă contractuală: 10 ani.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ro" className="scroll-smooth">
      <body className={`${inter.variable} min-h-dvh antialiased`}>
        {children}
      </body>
    </html>
  );
}
