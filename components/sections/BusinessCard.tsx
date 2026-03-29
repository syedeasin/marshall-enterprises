"use client";
import type { BusinessConfig } from "@/types";

interface BusinessCardProps {
    business: BusinessConfig;
    delay?: string;
}

export default function BusinessCard({ business, delay = "0ms" }: BusinessCardProps) {
    const isDefense = business.id === "defense";

    const handleMouseEnter = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.currentTarget.style.boxShadow = isDefense
            ? "0 30px 80px rgba(26,140,255,0.22), 0 0 0 1px rgba(26,140,255,0.3)"
            : "0 30px 80px rgba(255,140,30,0.18), 0 0 0 1px rgba(255,140,30,0.25)";
        e.currentTarget.style.transform = "translateY(-6px)";
    };

    const handleMouseLeave = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.currentTarget.style.boxShadow = "none";
        e.currentTarget.style.transform = "translateY(0)";
    };

    return (
        <a
            href={business.href}
            target="_blank"
            rel="noopener noreferrer"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            className="group relative block overflow-hidden animate-fade-up"
            style={{
                borderRadius: "18px",
                animationDelay: delay,
                transition: "transform 0.4s cubic-bezier(0.23,1,0.32,1), box-shadow 0.4s ease",
                minHeight: "380px",
            }}
        >
            {/* Background photo */}
            <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-[600ms] ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.04]"
                style={{
                    backgroundImage: `url('${business.heroImage}')`,
                    backgroundColor: isDefense ? "#0a0f1e" : "#1a0e00",
                }}
            />

            {/* Gradient overlay */}
            <div
                className="absolute inset-0"
                style={{
                    background: "linear-gradient(to top, rgba(0,0,0,0.97) 0%, rgba(0,0,0,0.55) 50%, rgba(0,0,0,0.15) 100%)",
                }}
            />

            {/* Card content — flex column, logo top, text bottom */}
            <div
                className="absolute inset-0 flex flex-col z-10"
                style={{padding: "24px"}}
            >
                {/* Logo — top, pushes text to bottom via auto margin */}
                <div style={{marginBottom: "auto"}}>
                    <img
                        src={business.logo}
                        alt={business.name}
                        style={{
                            height: "44px",
                            width: "auto",
                            objectFit: "contain",
                            objectPosition: "left center",
                        }}
                    />
                </div>

                {/* Spacer so logo and text never touch */}
                <div style={{minHeight: "48px"}}/>

                {/* Text block — always at bottom */}
                <div>
                    {/* Eyebrow */}
                    <div
                        style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: "10px",
                            letterSpacing: "0.35em",
                            textTransform: "uppercase",
                            color: isDefense ? "var(--color-defense)" : "var(--color-energy)",
                            marginBottom: "10px",
                            opacity: 0.85,
                        }}
                    >
                        {business.tagline}
                    </div>

                    {/* Title — clamp handles desktop/tablet/mobile in one line */}
                    <h2
                        style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: "clamp(20px, 3.2vw, 40px)",
                            lineHeight: "clamp(24px, 3.8vw, 46px)",
                            fontWeight: 700,
                            textTransform: "uppercase",
                            letterSpacing: "-1.5px",
                            color: "white",
                            marginBottom: "12px",
                        }}
                    >
                        {business.name}
                    </h2>

                    {/* Description — clamp for responsive size */}
                    <p
                        style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: "clamp(11px, 1.2vw, 14px)",
                            fontWeight: 300,
                            color: "rgba(255,255,255,0.7)",
                            lineHeight: "1.65",
                            marginBottom: "20px",
                            maxWidth: "340px",
                        }}
                    >
                        {business.description}
                    </p>

                    {/* CTA */}
                    <span
                        className="inline-flex items-center gap-2 rounded-full font-semibold uppercase cursor-pointer transition-all duration-200"
                        style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: "clamp(10px, 1vw, 12px)",
                            letterSpacing: "0.1em",
                            padding: "10px 22px",
                            whiteSpace: "nowrap",
                            ...(isDefense
                                ? {background: "var(--color-defense)", color: "white", border: "none"}
                                : {
                                    background: "transparent",
                                    color: "white",
                                    border: "2px solid rgba(255,255,255,0.7)"
                                }),
                        }}
                    >
                        {business.cta}
                        <span className="transition-transform duration-200 group-hover:translate-x-1">&#8594;</span>
                    </span>
                </div>
            </div>
        </a>
    );
}