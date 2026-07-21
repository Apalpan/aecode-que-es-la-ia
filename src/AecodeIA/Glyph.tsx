import React from "react";

type GlyphName =
  | "data"
  | "pattern"
  | "model"
  | "result"
  | "predict"
  | "generate"
  | "vision"
  | "automate"
  | "document"
  | "site"
  | "copilot"
  | "check"
  | "listen"
  | "read"
  | "act"
  | "warning"
  | "shield";

const paths: Record<GlyphName, React.ReactNode> = {
  data: (
    <>
      <path d="M7 6h10M7 12h10M7 18h10" />
      <circle cx="4" cy="6" r="1" />
      <circle cx="4" cy="12" r="1" />
      <circle cx="4" cy="18" r="1" />
    </>
  ),
  pattern: (
    <>
      <path d="M4 17l5-5 4 3 7-8" />
      <circle cx="4" cy="17" r="1.5" />
      <circle cx="9" cy="12" r="1.5" />
      <circle cx="13" cy="15" r="1.5" />
      <circle cx="20" cy="7" r="1.5" />
    </>
  ),
  model: (
    <>
      <circle cx="12" cy="12" r="3" />
      <circle cx="5" cy="6" r="2" />
      <circle cx="19" cy="6" r="2" />
      <circle cx="5" cy="18" r="2" />
      <circle cx="19" cy="18" r="2" />
      <path d="M7 7.5l3 2.8M17 7.5l-3 2.8M7 16.5l3-2.8M17 16.5l-3-2.8" />
    </>
  ),
  result: (
    <>
      <path d="M5 19V9m7 10V5m7 14v-7" />
      <path d="M3 19h18" />
    </>
  ),
  predict: (
    <>
      <path d="M4 17l5-5 4 3 7-8" />
      <path d="M16 7h4v4" />
    </>
  ),
  generate: (
    <>
      <path d="M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3z" />
      <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z" />
    </>
  ),
  vision: (
    <>
      <path d="M2.5 12s3.5-5 9.5-5 9.5 5 9.5 5-3.5 5-9.5 5-9.5-5-9.5-5z" />
      <circle cx="12" cy="12" r="2.5" />
    </>
  ),
  automate: (
    <>
      <path d="M5 7h10l-2.5-2.5M19 17H9l2.5 2.5" />
      <path d="M15 7l-2.5 2.5M9 17l2.5-2.5" />
    </>
  ),
  document: (
    <>
      <path d="M6 3h8l4 4v14H6z" />
      <path d="M14 3v5h5M9 12h6M9 16h6" />
    </>
  ),
  site: (
    <>
      <path d="M3 20h18M5 20V9l7-5 7 5v11M9 20v-6h6v6" />
      <path d="M2 10l10-7 10 7" />
    </>
  ),
  copilot: (
    <>
      <circle cx="12" cy="9" r="4" />
      <path d="M5 21c.8-4 3-6 7-6s6.2 2 7 6" />
      <path d="M4 7V5m16 2V5" />
    </>
  ),
  check: <path d="M5 12.5l4.2 4.2L19 7" />,
  listen: (
    <>
      <path d="M12 3a4 4 0 014 4v5a4 4 0 01-8 0V7a4 4 0 014-4z" />
      <path d="M5 11v1a7 7 0 0014 0v-1M12 19v3M8 22h8" />
    </>
  ),
  read: (
    <>
      <path d="M4 5.5A3.5 3.5 0 017.5 2H12v18H7.5A3.5 3.5 0 004 23z" />
      <path d="M20 5.5A3.5 3.5 0 0016.5 2H12v18h4.5A3.5 3.5 0 0120 23z" />
    </>
  ),
  act: (
    <>
      <path d="M4 12h12" />
      <path d="M12 6l6 6-6 6" />
      <circle cx="4" cy="12" r="2" />
    </>
  ),
  warning: (
    <>
      <path d="M12 3L2.8 20h18.4z" />
      <path d="M12 9v5M12 17.5v.2" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3l7 3v5c0 4.8-2.8 8.1-7 10-4.2-1.9-7-5.2-7-10V6z" />
      <path d="M8.5 12l2.2 2.2 4.8-5" />
    </>
  ),
};

export const Glyph: React.FC<{ name: GlyphName; size?: number }> = ({
  name,
  size = 36,
}) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    width={size}
    height={size}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.65"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {paths[name]}
  </svg>
);
