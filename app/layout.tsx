import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aven | Quiet order for refined living",
  description:
    "Premium robotic floor care for refined homes, designed around calm, precision, and seamless daily maintenance.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
