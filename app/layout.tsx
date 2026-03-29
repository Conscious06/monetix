import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://monetix.vercel.app"),
  title: {
    default: "Monetix",
    template: "%s | Monetix",
  },
  description:
    "Monetix turns everyday moments into cinematic memories and collectible memory tickets.",
  openGraph: {
    title: "Monetix",
    description:
      "Turn everyday moments into cinematic memories with Monetix.",
    url: "https://monetix.vercel.app",
    siteName: "Monetix",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Monetix",
    description:
      "Turn everyday moments into cinematic memories with Monetix.",
  },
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
