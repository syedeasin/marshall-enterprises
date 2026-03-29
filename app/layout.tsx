import type { Metadata } from "next";
import "@/styles/globals.css";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: { default: SITE.name, template: `%s | ${SITE.name}` },
  description: SITE.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="grain-overlay" aria-hidden />
        {children}
      </body>
    </html>
  );
}