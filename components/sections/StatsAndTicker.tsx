"use client";

const TICKER_IMAGES = [
    { src: "/images/ticker-img-01.jpg", alt: "Marshall Enterprises 01" },
    { src: "/images/ticker-img-02.jpg", alt: "Marshall Enterprises 02" },
    { src: "/images/ticker-img-03.jpg", alt: "Marshall Enterprises 03" },
    { src: "/images/ticker-img-04.jpg", alt: "Marshall Enterprises 04" },
    { src: "/images/ticker-img-05.jpg", alt: "Marshall Enterprises 05" },
    { src: "/images/ticker-img-06.jpg", alt: "Marshall Enterprises 06" },
    { src: "/images/ticker-img-07.jpg", alt: "Marshall Enterprises 07" },
];

const STATS = [
    { value: "80+", label: "Years of Experience" },
    { value: "60+", label: "Countries Served" },
    { value: "500+", label: "Enterprise Clients" },
    { value: "98%", label: "Client Retention Rate" },
];

const tickerItems = [...TICKER_IMAGES, ...TICKER_IMAGES];

const SECTION_MAX_WIDTH = "1200px";

export default function StatsAndTicker() {
    return (
        <>
            <style>{`
        @keyframes sat-ticker-scroll {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        .sat-ticker-track {
          display: flex;
          flex-direction: row;
          flex-wrap: nowrap;
          gap: 12px;
          width: max-content;
          animation: sat-ticker-scroll 35s linear infinite;
          will-change: transform;
        }

        .sat-ticker-track:hover {
          animation-play-state: paused;
        }

        .sat-two-col {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 48px;
          align-items: start;
        }

        .sat-drop-cap {
          font-size: clamp(36px, 4vw, 52px);
          font-weight: 700;
          line-height: 1;
          float: left;
          margin-right: 4px;
          margin-top: 4px;
          color: #ffffff;
          font-family: 'Inter', sans-serif;
        }

        .sat-stats-row {
          display: flex;
          justify-content: center;
          align-items: flex-start;
          flex-wrap: wrap;
          gap: 0;
          width: 100%;
        }

        .sat-stat-item {
          flex: 1;
          min-width: 160px;
          text-align: center;
          padding: 32px 24px;
          position: relative;
        }

        .sat-stat-item:not(:last-child)::after {
          content: '';
          position: absolute;
          right: 0;
          top: 50%;
          transform: translateY(-50%);
          height: 40px;
          width: 1px;
          background: rgba(255,255,255,0.1);
        }

        @media (max-width: 768px) {
          .sat-two-col {
            grid-template-columns: 1fr;
            gap: 24px;
          }
          .sat-stat-item {
            min-width: 140px;
            flex: 0 0 calc(50% - 0px);
          }
          .sat-stat-item:nth-child(2)::after {
            display: none;
          }
        }
      `}</style>

            <section
                style={{
                    width: "100%",
                    background: "#080808",
                    borderTop: "1px solid rgba(255,255,255,0.06)",
                    paddingTop: "100px",
                    boxSizing: "border-box",
                    overflowX: "hidden",
                }}
            >
                {/* ── Section header ───────────────────────────────── */}
                <div
                    style={{
                        maxWidth: SECTION_MAX_WIDTH,
                        margin: "0 auto",
                        padding: "0 40px",
                        paddingBottom: "32px",
                        textAlign: "center",
                        boxSizing: "border-box",
                    }}
                >
                    <p
                        style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: "10px",
                            letterSpacing: "0.4em",
                            textTransform: "uppercase",
                            color: "var(--color-defense, #1a8cff)",
                            marginBottom: "16px",
                            opacity: 0.9,
                        }}
                    >
                        About Us
                    </p>
                    <h2
                        style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: "clamp(24px, 3.5vw, 44px)",
                            fontWeight: 700,
                            textTransform: "none",
                            letterSpacing: "-1.2px",
                            color: "#ffffff",
                            margin: 0,
                        }}
                    >
                        Trusted by Governments &amp;<br />Enterprises Worldwide
                    </h2>
                </div>

                {/* ── Image ticker ─────────────────────────────────── */}
                <div
                    style={{
                        maxWidth: SECTION_MAX_WIDTH,
                        margin: "0 auto",
                        marginBottom: "32px",
                        position: "relative",
                        overflow: "hidden",
                        boxSizing: "border-box",
                    }}
                >
                    <div
                        aria-hidden="true"
                        style={{
                            position: "absolute", top: 0, bottom: 0, left: 0,
                            width: "120px", zIndex: 10, pointerEvents: "none",
                            background: "linear-gradient(to right, #080808 0%, transparent 100%)",
                        }}
                    />
                    <div
                        aria-hidden="true"
                        style={{
                            position: "absolute", top: 0, bottom: 0, right: 0,
                            width: "120px", zIndex: 10, pointerEvents: "none",
                            background: "linear-gradient(to left, #080808 0%, transparent 100%)",
                        }}
                    />
                    <div className="sat-ticker-track">
                        {tickerItems.map((img, i) => (
                            <div
                                key={i}
                                style={{
                                    flexShrink: 0,
                                    width: "240px",
                                    height: "280px",
                                    borderRadius: "16px",
                                    overflow: "hidden",
                                    border: "1px solid rgba(255,255,255,0.06)",
                                }}
                            >
                                <img
                                    src={img.src}
                                    alt={img.alt}
                                    style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                                />
                            </div>
                        ))}
                    </div>
                </div>

                {/* ══ CONTAINER 1 — Two-column text ════════════════════ */}
                <div
                    style={{
                        maxWidth: SECTION_MAX_WIDTH,
                        margin: "0 auto",
                        padding: "0 40px",
                        marginBottom: "24px",
                        boxSizing: "border-box",
                    }}
                >
                    <div className="sat-two-col">

                        {/* Left column */}
                        <p
                            style={{
                                fontFamily: "'Inter', sans-serif",
                                fontSize: "15px",
                                fontWeight: 300,
                                color: "rgba(255,255,255,0.7)",
                                lineHeight: 1.85,
                                margin: 0,
                                textAlign: "left",
                            }}
                        >
                            <span className="sat-drop-cap">M</span>
                            arshall Defense is a global defense supply company, delivering
                            firearms, ammunition, apparel, and tactical solutions with
                            unwavering compliance, seamless international logistics, and a
                            reputation for proven reliability. Meanwhile, Marshall Energy
                            stands at the forefront of vapor and renewable energy innovation,
                            pioneering advanced technologies that drive sustainable,
                            efficient, and affordable recovery systems—
                        </p>

                        {/* Right column */}
                        <p
                            style={{
                                fontFamily: "'Inter', sans-serif",
                                fontSize: "15px",
                                fontWeight: 300,
                                color: "rgba(255,255,255,0.7)",
                                lineHeight: 1.85,
                                margin: 0,
                                textAlign: "left",
                            }}
                        >
                            powering progress and energizing the future of society.
                            Meanwhile, Marshall Energy stands at the forefront of vapor and
                            renewable energy innovation, pioneering advanced technologies
                            that drive sustainable, efficient, and affordable recovery
                            systems—powering progress and energizing the future of society.
                        </p>

                    </div>
                </div>

                {/* ══ CONTAINER 2 — Stats row, full-width, center aligned ═ */}
                <div
                    style={{
                        maxWidth: SECTION_MAX_WIDTH,
                        margin: "0 auto",
                        padding: "0 40px 100px",
                        boxSizing: "border-box",
                    }}
                >
                    {/* Stats bar with dividers */}
                    <div
                        style={{
                            width: "100%",
                            borderRadius: "16px",
                            border: "1px solid rgba(255,255,255,0.07)",
                            background: "#0d0d0d",
                            overflow: "hidden",
                        }}
                    >
                        <div className="sat-stats-row">
                            {STATS.map(({ value, label }) => (
                                <div key={label} className="sat-stat-item">
                                    <p
                                        style={{
                                            fontFamily: "'Inter', sans-serif",
                                            fontSize: "clamp(28px, 3.5vw, 48px)",
                                            fontWeight: 700,
                                            letterSpacing: "-2px",
                                            color: "#ffffff",
                                            lineHeight: 1,
                                            marginBottom: "8px",
                                            margin: "0 0 8px 0",
                                        }}
                                    >
                                        {value}
                                    </p>
                                    <p
                                        style={{
                                            fontFamily: "'Inter', sans-serif",
                                            fontSize: "11px",
                                            fontWeight: 400,
                                            letterSpacing: "0.08em",
                                            color: "rgba(255,255,255,0.35)",
                                            textTransform: "uppercase",
                                            margin: 0,
                                        }}
                                    >
                                        {label}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

            </section>
        </>
    );
}