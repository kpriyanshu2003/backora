import "./globals.css";
import type React from "react";
import type { Metadata } from "next";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Backora - Server-side code, sorted.",
  description: "A hub for clean, secure server-side code snippets",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`font-mono antialiased`}>
        <div>{children}</div>
        <Footer />
      </body>
    </html>
  );
}
