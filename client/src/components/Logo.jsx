// Doorly logo: the D-door mark + "DOORLY" wordmark.
// Usage:
//   <Logo />                      light background, size 40
//   <Logo variant="dark" />        on dark backgrounds
//   <Logo size={28} showText={false} />   mark only
function Logo({ size = 40, variant = "light", showText = true }) {
  const outline = variant === "dark" ? "#FFFFFF" : "#1E293B";
  const text = variant === "dark" ? "#FFFFFF" : "#1E293B";

  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: size * 0.3 }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        role="img"
        aria-label="Doorly"
      >
        <path
          d="M16 10 H30 a22 22 0 0 1 0 44 H16 Z"
          fill="none"
          stroke={outline}
          strokeWidth="5"
          strokeLinejoin="round"
        />
        <rect x="23" y="19" width="14" height="26" rx="2" fill="#F59E0B" />
        <circle cx="33" cy="33" r="1.8" fill="#1E293B" />
      </svg>

      {showText && (
        <span
          style={{
            fontFamily: "Manrope, system-ui, sans-serif",
            fontWeight: 800,
            fontSize: size * 0.55,
            letterSpacing: "0.14em",
            color: text,
          }}
        >
          DOORLY
        </span>
      )}
    </span>
  );
}

export default Logo;
