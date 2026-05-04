const VALUES = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden>
        <circle cx="14" cy="14" r="13" stroke="currentColor" strokeWidth="1.5" />
        <path d="M9 14.5L12.5 18L19 11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    accent: "var(--color-defense)",
    title: "Uncompromising Quality",
    body:
      "Every product and solution we deliver is held to the highest engineering and compliance standards — no exceptions, no shortcuts.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden>
        <path d="M14 3L17.5 10.5H25L19 15.5L21.5 23L14 18.5L6.5 23L9 15.5L3 10.5H10.5L14 3Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    ),
    accent: "var(--color-energy)",
    title: "Integrity First",
    body:
      "Transparency, accountability, and ethical conduct are the foundation of every relationship we build — with clients, partners, and communities.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden>
        <path d="M5 20C9 20 10 10 14 10C18 10 19 20 23 20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="14" cy="6" r="2.5" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    ),
    accent: "var(--color-defense)",
    title: "Continuous Innovation",
    body:
      "We invest in R&D and emerging technologies to stay ahead of the curve, giving our clients a decisive edge in competitive markets.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden>
        <circle cx="9" cy="10" r="4" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="19" cy="10" r="4" stroke="currentColor" strokeWidth="1.5" />
        <path d="M3 23C3 19.134 5.686 16 9 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M25 23C25 19.134 22.314 16 19 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M9 16H19" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    accent: "var(--color-energy)",
    title: "Global Partnership",
    body:
      "Our clients span governments, defence forces, and industrial enterprises worldwide. We grow when they grow — and we take that responsibility seriously.",
  },
];

export default function CoreValues() {
  return (
    <section
      className="relative w-full"
      style={{
        background: "#050505",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        padding: "100px 40px",
      }}
    >
      {/* Subtle bottom glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 40% at 50% 100%, rgba(255,140,30,0.04) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1200px]">
        {/* Section header */}
        <div className="mb-14 text-center animate-fade-up">
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "10px",
              letterSpacing: "0.4em",
              textTransform: "uppercase",
              color: "var(--color-defense)",
              marginBottom: "16px",
              opacity: 0.9,
            }}
          >
            Our Principles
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
            What Drives Us
          </h2>
        </div>

        {/* Values grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "20px",
          }}
          className="max-[900px]:!grid-cols-2 max-[500px]:!grid-cols-1"
        >
          {VALUES.map(({ icon, accent, title, body }) => (
            <div
              key={title}
              className="animate-fade-up"
              style={{
                borderRadius: "16px",
                border: "1px solid rgba(255,255,255,0.07)",
                background: "#0d0d0d",
                padding: "32px 24px",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
              }}
            >
              {/* Icon */}
              <span style={{ color: accent }}>{icon}</span>

              {/* Title */}
              <h3
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "15px",
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "-0.3px",
                  color: "#ffffff",
                }}
              >
                {title}
              </h3>

              {/* Body */}
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: "13px",
                  fontWeight: 300,
                  color: "rgba(255,255,255,0.5)",
                  lineHeight: 1.75,
                }}
              >
                {body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
