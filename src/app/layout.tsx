import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Virgo — Customer Operations & Intelligence Platform",
  description:
    "A case study exploring a centralized workspace for customer interactions, service management, workforce operations and business intelligence."
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
