import { BUSINESSES } from "@/data/site";

export default function OurDivisions() {
  const defense = BUSINESSES[0];
  const energy = BUSINESSES[1];

  const divisions = [
    {
      biz: defense,
      accent: "var(--color-defense)",
      accentRgb: "26,140,255",
      highlights: [
        "Military-grade tactical equipment",
        "Advanced sporting & outdoor gear",
        "Intelligence-integrated systems",
        "Government & enterprise supply",
      ],
    },
    {
      biz: energy,
      accent: "var(--color-energy)",
      accentRgb: "255,157,42",
      highlights: [
        "Net-zero industrial infrastructure",
        "Energy storage & distribution",
        "Industrial supply chain solutions",
        "Sustainable resource management",
      ],
    },
  ];

  return (
    <section
      className="relative w-full"
      style={{
        background: "#080808",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        padding: "100px 40px",
      }}
    >
      <div className="mx-auto max-w-[1200px]">
        {/* Section header */}
        <div className="mb-14 text-center animate-fade-up">
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "10px",
              letterSpacing: "0.4em",
              textTransform: "uppercase",
              color: "var(--color-energy)",
              marginBottom: "16px",
              opacity: 0.9,
            }}
          >
            Our Businesses
          </p>
          <h2
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "clamp(24px, 3.5vw, 44px)",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "-1.2px",
              color: "#ffffff",
            }}
          >
            Two Divisions, One Standard of Excellence
          </h2>
        </div>

        {/* Division cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "24px",
          }}
          className="max-[700px]:!grid-cols-1"
        >
          {divisions.map(({ biz, accent, accentRgb, highlights }) => (
            <div
              key={biz.id}
              className="animate-fade-up relative overflow-hidden"
              style={{
                borderRadius: "18px",
                border: `1px solid rgba(${accentRgb}, 0.15)`,
                background: "#0d0d0d",
              }}
            >
              {/* Hero image strip */}
              <div
                style={{
                  height: "200px",
                  backgroundImage: `url('${biz.heroImage}')`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  position: "relative",
                }}
              >
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background: `linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, rgba(13,13,13,1) 100%)`,
                  }}
                />
                {/* Logo overlay */}
                <div
                  style={{
                    position: "absolute",
                    bottom: "20px",
                    left: "24px",
                  }}
                >
                  <img
                    src={biz.logo}
                    alt={biz.name}
                    style={{ height: "36px", width: "auto", objectFit: "contain" }}
                  />
                </div>
              </div>

              {/* Content */}
              <div style={{ padding: "28px 28px 32px" }}>
                {/* Eyebrow */}
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "10px",
                    letterSpacing: "0.35em",
                    textTransform: "uppercase",
                    color: accent,
                    marginBottom: "10px",
                    opacity: 0.9,
                  }}
                >
                  {biz.tagline}
                </p>

                {/* Name */}
                <h3
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "clamp(18px, 2.2vw, 26px)",
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "-0.8px",
                    color: "#ffffff",
                    marginBottom: "12px",
                  }}
                >
                  {biz.name}
                </h3>

                {/* Description */}
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "14px",
                    fontWeight: 300,
                    color: "rgba(255,255,255,0.55)",
                    lineHeight: 1.7,
                    marginBottom: "24px",
                  }}
                >
                  {biz.description}
                </p>

                {/* Divider */}
                <div
                  style={{
                    height: "1px",
                    background: `rgba(${accentRgb}, 0.12)`,
                    marginBottom: "20px",
                  }}
                />

                {/* Highlights */}
                <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "10px" }}>
                  {highlights.map((item) => (
                    <li
                      key={item}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        fontFamily: "'Inter', sans-serif",
                        fontSize: "13px",
                        fontWeight: 400,
                        color: "rgba(255,255,255,0.6)",
                      }}
                    >
                      <span
                        style={{
                          display: "inline-block",
                          width: "5px",
                          height: "5px",
                          borderRadius: "50%",
                          background: accent,
                          flexShrink: 0,
                        }}
                      />
                      {item}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href={biz.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    marginTop: "28px",
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "11px",
                    fontWeight: 600,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: accent,
                    textDecoration: "none",
                  }}
                >
                  {biz.cta}
                  <span style={{ fontSize: "14px" }}>&#8594;</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
