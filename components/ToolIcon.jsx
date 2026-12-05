// Small app icons for the Digital Toolkit, drawn here so nothing loads from elsewhere.
// Each is 48 × 48 and decorative: the tool's name is always written next to it.
const BOX = { ps: ["#001e36", "#31a8ff", "Ps"], ai: ["#330000", "#ff9a00", "Ai"], ae: ["#00005b", "#9999ff", "Ae"], maya: ["#0b2b2e", "#37a5cc", "M"] };
const SHIELD = { html: ["#e34f26", "#ef652a", "5"], css: ["#1572b6", "#33a9dc", "3"] };

export default function ToolIcon({ icon }) {
  const common = { viewBox: "0 0 48 48", width: 48, height: 48, "aria-hidden": true, focusable: "false", className: "tool-svg" };

  if (icon === "figma")
    return (
      <svg {...common}>
        <g transform="translate(12.6 6.9) scale(0.6)">
          <path fill="#f24e1e" d="M0 9.5A9.5 9.5 0 0 1 9.5 0H19v19H9.5A9.5 9.5 0 0 1 0 9.5z" />
          <path fill="#ff7262" d="M19 0h9.5a9.5 9.5 0 1 1 0 19H19z" />
          <path fill="#a259ff" d="M0 28.5A9.5 9.5 0 0 1 9.5 19H19v19H9.5A9.5 9.5 0 0 1 0 28.5z" />
          <circle fill="#1abcfe" cx="28.5" cy="28.5" r="9.5" />
          <path fill="#0acf83" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" />
        </g>
      </svg>
    );

  if (SHIELD[icon]) {
    const [a, b, n] = SHIELD[icon];
    return (
      <svg {...common}>
        <path fill={a} d="M8 4h32l-3 34-13 6-13-6z" />
        <path fill={b} d="M24 7h13l-2.6 29.4L24 41z" />
        <text x="24" y="31" textAnchor="middle" fill="#fff" fontSize="20" fontWeight="700" fontFamily="var(--font-sans), sans-serif">{n}</text>
      </svg>
    );
  }

  if (icon === "js")
    return (
      <svg {...common}>
        <rect x="4" y="4" width="40" height="40" rx="6" fill="#f7df1e" />
        <text x="40" y="39" textAnchor="end" fill="#1a1a1a" fontSize="17" fontFamily="var(--font-message), monospace">JS</text>
      </svg>
    );

  const [bg, fg, label] = BOX[icon] || ["#201b31", "#dcb1c2", "?"];
  return (
    <svg {...common}>
      <rect x="5" y="5" width="38" height="38" rx="8" fill={bg} stroke={fg} strokeWidth="2" />
      <text x="24" y="31.5" textAnchor="middle" fill={fg} fontSize="18" fontFamily="var(--font-message), monospace">{label}</text>
    </svg>
  );
}
