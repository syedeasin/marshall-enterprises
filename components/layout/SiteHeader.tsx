import Link from "next/link";
import LogoMark from "@/components/ui/LogoMark";
import { SITE } from "@/data/site";

export default function SiteHeader() {
  return (
    <header className="relative z-10 flex-shrink-0 flex items-center justify-center px-10 py-[22px] border-b border-white/[0.12] animate-fade-up">
      <Link href="/" className="flex items-center gap-3.5 no-underline">
        <img
            src="/images/logos/marshallEnterpriseLogo.png"
            alt="Marshall Enterprises"
            style={{height: "64px", width: "auto", objectFit: "contain"}}
        />
      </Link>
    </header>
  );
}