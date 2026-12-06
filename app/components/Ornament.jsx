// Original geometric band (triangles + rhombus), used as a decorative stripe.
export default function Ornament({ className = "", color = "#FFFFFF", opacity = 0.35 }) {
  return (
    <svg className={className} aria-hidden="true" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id={"orn-" + opacity} width="56" height="64" patternUnits="userSpaceOnUse">
          <g fill="none" stroke={color} strokeOpacity={opacity} strokeWidth="2">
            <path d="M0 0 L28 16 L0 32 Z M56 0 L28 16 L56 32 Z M0 32 L28 48 L0 64 Z M56 32 L28 48 L56 64 Z" />
            <path d="M28 8 L36 16 L28 24 L20 16 Z M28 40 L36 48 L28 56 L20 48 Z" fill={color} fillOpacity={opacity * 0.6} stroke="none" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#orn-${opacity})`} />
    </svg>
  );
}
