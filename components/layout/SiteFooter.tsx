import { SITE } from "@/data/site";

export default function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative z-10 flex-shrink-0 text-center px-5 py-[10px] pb-3.5" style={{ animation: "fadeUp 0.6s 400ms ease both" }}>
      <p style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "10px", letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(255,255,255,0.2)" }}>
        &copy; {year} {SITE.name} &nbsp;&middot;&nbsp; All Rights Reserved
      </p>
    </footer>
  );
}