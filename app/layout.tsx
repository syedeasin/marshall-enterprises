// import type { Metadata } from "next";
// import "@/styles/globals.css";
// import { SITE } from "@/data/site";
//
// export const metadata: Metadata = {
//   title: { default: SITE.name, template: `%s | ${SITE.name}` },
//   description: SITE.description,
// };
//
// export default function RootLayout({ children }: { children: React.ReactNode }) {
//   return (
//     <html lang="en">
//       <body>
//         <div className="grain-overlay" aria-hidden />
//         {children}
//       </body>
//     </html>
//   );
// }

import type { Metadata } from "next";
import "@/styles/globals.css";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
    metadataBase: new URL(SITE.url),
    title: { default: SITE.name, template: `%s | ${SITE.name}` },
    description: SITE.description,

    // ↓ এই openGraph block-টাই preview card বানায়
    openGraph: {
        type: "website",
        locale: "en_US",
        url: SITE.url,
        siteName: SITE.name,
        title: SITE.name,
        description: SITE.description,
        images: [
            {
                url: SITE.ogImage,
                width: 1200,
                height: 630,
                alt: SITE.name,
            },
        ],
    },

    // ↓ Twitter/X-এর জন্য আলাদা tag লাগে
    twitter: {
        card: "summary_large_image",
        title: SITE.name,
        description: SITE.description,
        images: [SITE.ogImage],
    },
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