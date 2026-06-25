import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "DFS Furniture — Premium Furniture for Elegant Living",
  description:
    "DFS Furniture offers premium furniture for homes, offices, cafes, showrooms, and commercial spaces — crafted with elegance, comfort, and character.",
  keywords:
    "premium furniture, luxury furniture, elegant furniture, premium sofa, custom wardrobe, dining table, kitchen set, office furniture, cafe furniture, DFS furniture",
  icons: {
    icon: "/img/dfs-logo.png",
    apple: "/img/dfs-logo.png",
  },
  openGraph: {
    title: "DFS Furniture — Premium Furniture for Elegant Living",
    description:
      "DFS Furniture offers premium furniture for homes, offices, cafes, showrooms, and commercial spaces.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${montserrat.variable} scroll-smooth`}
    >
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
