import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";

export const metadata: Metadata = {
  title: "BharatVoyage | Ultimate Indian Travel Guide",
  description: "AI-powered travel planning, offline guides, and immersive AR experiences for your next trip to India.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <nav className="container navbar">
          <Link href="/" style={{ textDecoration: 'none' }}>
            <h2 className="text-gradient" style={{ margin: 0 }}>BharatVoyage</h2>
          </Link>
          <div className="nav-links">
            <Link href="/plan">Plan Trip</Link>
            <Link href="/social">Social</Link>
            <Link href="/safety">Safety Hub</Link>
          </div>
        </nav>
        <main>
          {children}
        </main>
      </body>
    </html>
  );
}
