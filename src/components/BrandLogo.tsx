export interface BrandLogoProps {
  variant?: "on-light" | "on-dark";
  className?: string;
}

/**
 * Pure symbolic fashion-house emblem (zero words / letters).
 * Interlocking tailored lapel chevrons + central crimson woven thread diamond.
 */
export function BrandLogo({
  variant = "on-light",
  className = "h-11 w-11",
}: BrandLogoProps) {
  const primary = variant === "on-light" ? "#141414" : "#FFFFFF";
  const accent = "#C83232";

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer precision architectural frame with tailored corner notches */}
      <path
        d="M10 4H38L44 10V38L38 44H10L4 38V10L10 4Z"
        stroke={primary}
        strokeWidth="2.2"
      />

      {/* Upper interlocking tailored lapel chevron */}
      <path
        d="M24 9.5L36.5 22H30.7L24 15.3L17.3 22H11.5L24 9.5Z"
        fill={primary}
      />

      {/* Lower interlocking tailored lapel chevron */}
      <path
        d="M24 38.5L11.5 26H17.3L24 32.7L30.7 26H36.5L24 38.5Z"
        fill={primary}
      />

      {/* Signature crimson woven diamond & horizontal thread lock */}
      <path d="M24 18.8L29.2 24L24 29.2L18.8 24L24 18.8Z" fill={accent} />
      <rect x="8.5" y="23.1" width="6.5" height="1.8" fill={accent} />
      <rect x="33" y="23.1" width="6.5" height="1.8" fill={accent} />
    </svg>
  );
}
