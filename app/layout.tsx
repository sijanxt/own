import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "UFOLD WORKS — Independent creative studio",
  description: "UFOLD WORKS builds identities, digital worlds, and moving ideas for brands with somewhere to go.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
