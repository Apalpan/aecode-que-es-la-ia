import { config } from "@remotion/eslint-config-flat";

// Las reglas de Remotion sólo aplican al lado video (src/video).
// El deck web (src/deck, src/slides) se valida con tsc + vite build.
export default [
  {
    ignores: [
      "src/deck/**",
      "src/slides/**",
      "src/styles/**",
      "src/App.tsx",
      "src/main.tsx",
      "src/vite-env.d.ts",
      "dist/**",
      "build/**",
      "out/**",
      "html-dist/**",
    ],
  },
  ...config,
];
