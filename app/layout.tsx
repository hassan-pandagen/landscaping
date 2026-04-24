import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Scapegoat Landscaping — Shape the Earth.",
  description:
    "Premium landscape architecture in the 706. Hardscaping, turf care, lighting, and modern outdoor living spaces.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
