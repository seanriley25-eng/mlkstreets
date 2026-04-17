import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "MLK Streets | True Crime Documentary Series",
  description:
    "Over 900 streets in America bear the name of Dr. Martin Luther King Jr. Behind every street sign, there are stories that never made it past the local news. We're telling them — state by state, street by street.",
  keywords: [
    "true crime",
    "documentary",
    "MLK",
    "Martin Luther King",
    "unsolved murders",
    "cold cases",
    "crime documentary",
  ],
  openGraph: {
    title: "MLK Streets | Coming Soon",
    description:
      "Every city has one. Not every story gets told. A true crime documentary series exploring unsolved cases from MLK-named streets across all 50 states.",
    url: "https://mlkstreets.com",
    siteName: "MLK Streets",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "MLK Streets | Coming Soon",
    description:
      "Every city has one. Not every story gets told. True crime documentary series — coming soon.",
    creator: "@themlkstreets",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} antialiased`}>{children}</body>
    </html>
  );
}
