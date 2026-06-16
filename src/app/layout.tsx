import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "DIG - Disturbed Innovations Group",
  description: "Breakthrough traditional advertising with cutting-edge 8K Ultra-HD 3D technology and experiential campaigns",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const isPrivate = process.env.NEXT_PUBLIC_PRIVATE_MODE === 'true';

  if (isPrivate) {
    return (
      <html lang="en">
        <body className={`${inter.variable} antialiased`} suppressHydrationWarning={true}>
          {/* Blank screen for private mode */}
        </body>
      </html>
    );
  }

  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`} suppressHydrationWarning={true}>
        {children}
      </body>
    </html>
  );
}
