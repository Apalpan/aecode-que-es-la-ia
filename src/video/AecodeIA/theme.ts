import { loadFont } from "@remotion/google-fonts/Manrope";

const loadedFont = loadFont("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin", "latin-ext"],
  ignoreTooManyRequestsWarning: true,
});

export const fontFamily = loadedFont.fontFamily;

export const palette = {
  bg: "#F5F5F6",
  bgSoft: "#EEF3F8",
  bgDeep: "#0D0F1F",
  surface: "#FFFFFF",
  surfaceRaised: "#F8F8FC",
  border: "#D9DCEC",
  borderStrong: "#B8BED8",
  text: "#202231",
  muted: "#59617E",
  violet: "#4A3AC1",
  lavender: "#A6A7FF",
  blue: "#4465EE",
  blueSoft: "#E8ECFF",
  green: "#17B14E",
  mint: "#DDF7E6",
  danger: "#D64F45",
  dangerSoft: "#FCE9E7",
  white: "#FFFFFF",
} as const;

export const gradientText = `linear-gradient(100deg, ${palette.violet}, ${palette.blue} 55%, ${palette.green})`;

export const shadow = "0 28px 80px rgba(32, 34, 49, 0.12)";
