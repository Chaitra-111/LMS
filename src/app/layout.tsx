import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "TechSkill LMS",
  description: "A Next.js and Tailwind LMS for technology practice tests.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
