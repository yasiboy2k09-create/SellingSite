import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "KVS Marketing",
  description: "Premium digital marketing agency website"
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}