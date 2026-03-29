// components/layout/SiteFooter.tsx

import { SITE } from "@/data/site";

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="
        relative z-10 flex-shrink-0
        text-center px-5 py-[10px] pb-3.5
        animate-fade-up [animation-delay:400ms]
      "
    >
      <p
        className="text-[10px] tracking-[0.25em] uppercase text-white/20"
        style={{ fontFamily: "'Inter', sans-serif" }}
      >
        &copy; {year} {SITE.name} &nbsp;&middot;&nbsp; All Rights Reserved
      </p>
    </footer>
  );
}