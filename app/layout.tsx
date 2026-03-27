import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";

const editorial = Cormorant_Garamond({
  variable: "--font-editorial",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const body = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Wrappit | Premium Cafe & Restaurant in Sumerpur",
  description:
    "Wrappit is a premium multi-cuisine cafe in Sumerpur, Rajasthan serving warm coffee, signature wraps, and elevated comfort plates.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${editorial.variable} ${body.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full bg-cream-50 text-mocha-900"
      >
        {children}
      </body>
    </html>
  );
}
