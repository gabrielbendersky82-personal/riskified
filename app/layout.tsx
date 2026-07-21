import type { Metadata } from "next";
import { Hanken_Grotesk } from "next/font/google";
import { content } from "@/data/content";
import "./globals.css";

const sans = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(content.siteUrl),
  title: `${content.name} × ${content.company} — ${content.role} Application`,
  description: content.seoDescription,
  // This page exists for one audience that receives the link directly.
  // noindex keeps it out of search (and away from the company's own queries)
  // while leaving OG link previews fully intact.
  robots: { index: false, follow: false },
  openGraph: {
    title: `${content.name} → ${content.company}`,
    description: content.seoDescription,
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${content.name} → ${content.company}`,
    description: content.seoDescription,
    images: ["/og.png"],
  },
  icons: {
    icon: "/favicon.svg",
  },
};

// Set the theme before paint to avoid a flash of the wrong palette.
const themeScript = `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||t==='light'){document.documentElement.setAttribute('data-theme',t);}}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={sans.variable}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
