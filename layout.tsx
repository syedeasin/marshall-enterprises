// app/layout.tsx
import type { Metadata } from "next";
import "@/styles/globals.css";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: {
    default: SITE.name,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  metadataBase: new URL(SITE.url),
  openGraph: {
    siteName: SITE.name,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* Grain texture overlay — rendered once at root level */}
        <div className="grain-overlay" aria-hidden />
        {children}
      </body>
    </html>
  );
}
