import type { CSSProperties } from "react";

// "Command Center" — the admin CRM's own LIGHT theme. Kept separate from
// @/lib/theme (the light palette the public /circle view still uses), so
// re-skinning the CRM never touches the marketing site.
//
// Violet accent for active/interactive state, a gold CTA, on a near-black
// white canvas — modelled on the reference design.

export const ACCENT = "#8B5CF6"; // violet — active nav, links, focus
export const ACCENT_TEXT = "#6D3FE0"; // deeper violet for text/icons on light
export const ACCENT_TINT = "rgba(139,92,246,0.12)"; // active/hover fills
export const GOLD = "#F3C969"; // primary CTA (Add contact, New proposal…)
export const GREEN = "#16A36A"; // won · whatsapp · positive
export const RED = "#DC2626"; // lost · overdue
export const BLUE = "#2F6FDE";
export const VIOLET = "#7C5CE0";

export const INK = "#14141F"; // primary text
export const MUTED = "#5B5D70"; // secondary text
export const FAINT = "#8A8CA0"; // tertiary text / labels

export const PAGE = "#FFFFFF"; // app background
export const CARD = "#FFFFFF"; // card surface
export const CARD_2 = "#F6F6FA"; // slightly raised surface
export const LINE = "rgba(20,20,40,0.10)"; // hairlines
export const FILL = "#F2F3F8"; // inputs / inset fills

export const BORDER = `1px solid ${LINE}`;
export const SHADOW = "0 1px 2px rgba(20,20,40,0.06), 0 10px 28px rgba(20,20,40,0.07)";
export const RADIUS = 16;
export const SIDEBAR_W = 250;

export const inputS: CSSProperties = {
  width: "100%",
  background: FILL,
  border: BORDER,
  color: INK,
  padding: "11px 13px",
  fontSize: 13.5,
  fontFamily: "inherit",
  borderRadius: 10,
  outline: "none",
};

export const cardS: CSSProperties = {
  background: CARD,
  border: BORDER,
  borderRadius: RADIUS,
  padding: "22px 24px",
  boxShadow: SHADOW,
};

export const btnS: CSSProperties = {
  background: GOLD,
  color: "#1c1706",
  border: "none",
  padding: "10px 18px",
  fontSize: 13,
  fontWeight: 800,
  borderRadius: 12,
  cursor: "pointer",
  fontFamily: "inherit",
};

export const ghostS: CSSProperties = {
  background: "rgba(20,20,40,0.04)",
  border: BORDER,
  color: INK,
  padding: "9px 16px",
  fontSize: 12.5,
  fontWeight: 600,
  borderRadius: 12,
  cursor: "pointer",
  fontFamily: "inherit",
};

export const labelS: CSSProperties = {
  fontSize: 11,
  fontWeight: 800,
  color: FAINT,
  textTransform: "uppercase",
  letterSpacing: "0.12em",
};
