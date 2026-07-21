export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;

const rawScenes = [
  { id: "cover", label: "La idea clave", duration: 270 },
  { id: "definition", label: "Qué es", duration: 270 },
  { id: "learning", label: "Cómo aprende", duration: 300 },
  { id: "taxonomy", label: "El mapa", duration: 300 },
  { id: "predictive", label: "Predecir o crear", duration: 270 },
  { id: "llm", label: "Cómo habla", duration: 300 },
  { id: "capabilities", label: "Qué puede hacer", duration: 300 },
  { id: "alphago", label: "La jugada 37", duration: 330 },
  { id: "risks", label: "Usarla con criterio", duration: 300 },
  { id: "close", label: "Tu siguiente paso", duration: 270 },
] as const;

let cursor = 0;
export const SCENES = rawScenes.map((scene, index) => {
  const current = { ...scene, start: cursor, index };
  cursor += scene.duration;
  return current;
});

export const DURATION_IN_FRAMES = cursor;

export const VAULT_SOURCES = [
  "IA — 100 Conceptos Clave · v1.3",
  "Guía AECODE · Dominando la IA para aprender y enseñar",
];
