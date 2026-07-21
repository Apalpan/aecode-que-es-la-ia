import { loadFont } from "@remotion/google-fonts/Manrope";

const loadedFont = loadFont("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin", "latin-ext"],
  ignoreTooManyRequestsWarning: true,
});

export const fontFamily = loadedFont.fontFamily;

export const palette = {
  bg: "#0E1121",
  bgDeep: "#0D0F1F",
  surface: "#13172F",
  surfaceRaised: "#1B1E3C",
  border: "#7C7EDF66",
  text: "#EEF3F8",
  muted: "#A2B4CB",
  violet: "#7C7EDF",
  lavender: "#A6A7FF",
  blue: "#4465EE",
  green: "#17B14E",
  mint: "#95E3B1",
  danger: "#E26A62",
  white: "#FFFFFF",
} as const;

export const gradientText = `linear-gradient(110deg, ${palette.lavender}, ${palette.blue} 50%, ${palette.green})`;

export const shadow = "0 34px 100px rgba(0, 0, 0, 0.52)";
