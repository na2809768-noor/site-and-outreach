import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import "../styles/variables.css";
import "../styles/site.css";
import ViewBeacon from "../components/ViewBeacon";
import { siteUrl } from "../lib/site-url";
import { Literata } from "next/font/google";
// YOUR TURN start font
// Chapter 2.13. Import one family from next/font/google in two weights, here, and use it below.
const font = Literata({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-literata",
  display: "swap",
});
// YOUR TURN end font


// YOUR TURN start site-metadata
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: "Noor Amina | Web Developer",
    template: "%s | Noor Amina",
  },
  description:
    "I am a BS IT student building practical web applications with React and the MERN stack. Explore my projects and web development articles.",
  openGraph: {
    url: siteUrl(),
    title: "Noor Amina | Web Developer",
    description:
      "I am a BS IT student building practical web applications with React and the MERN stack. Explore my projects and web development articles.",
    type: "website",
  },
};
// YOUR TURN end site-metadata


export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={font.variable}>
      <body>
        <header>
          <Link href="/" className="site-name">
            {/* YOUR TURN start site-name */}
            Noor Amina
            {/* YOUR TURN end site-name */}
          </Link>
          <nav aria-label="Main">
            <Link href="/">Projects</Link>
            <Link href="/about">About</Link>
            <Link href="/blog">Writing</Link>
          </nav>
        </header>
        {children}
        <footer>
          <p>Live at {siteUrl()}</p>
          {/* YOUR TURN start privacy-link */}
          {null}
          {/* YOUR TURN end privacy-link */}
        </footer>
        <ViewBeacon />
      </body>
    </html>
  );
}
