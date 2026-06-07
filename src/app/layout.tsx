import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import {ReactNode} from "react";

const manrope = Manrope({
  subsets: ["latin", "latin-ext"],
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  title: {
    default: "Akor Job Agency",
    template: "%s | Akor Job Agency",
  },
};

export default function RootLayout({children}: {
  children: ReactNode;
}) {
  return (
    <html
      suppressHydrationWarning
      className={`${manrope.variable} h-full antialiased`}
    >
    <body className="min-h-full">
    {children}
    </body>
    </html>
  );
}