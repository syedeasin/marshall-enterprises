// components/ui/LogoMark.tsx
// ─────────────────────────────────────────────
// The ME circular logo mark.
// Used in the header and on each business card.
// ─────────────────────────────────────────────

interface LogoMarkProps {
  size?: number;
  className?: string;
}

export default function LogoMark({ size = 48, className = "" }: LogoMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <circle cx="24" cy="24" r="23" stroke="white" strokeWidth="1.5" />
      <circle cx="24" cy="24" r="19" stroke="white" strokeWidth="0.6" opacity="0.35" />
      <text
        x="24"
        y="30"
        textAnchor="middle"
        fontFamily="'Bebas Neue', sans-serif"
        fontSize="18"
        fill="white"
        letterSpacing="1"
      >
        ME
      </text>
    </svg>
  );
}
