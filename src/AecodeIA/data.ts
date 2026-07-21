export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;

const rawScenes = [
  { id: "cover", label: "La pregunta", duration: 180 },
  { id: "definition", label: "La idea", duration: 180 },
  { id: "pipeline", label: "Cómo funciona", duration: 240 },
  { id: "taxonomy", label: "El mapa", duration: 240 },
  { id: "learning", label: "Cómo aprende", duration: 270 },
  { id: "capabilities", label: "Qué puede hacer", duration: 240 },
  { id: "aec", label: "IA en AEC", duration: 300 },
  { id: "limits", label: "Los límites", duration: 270 },
  { id: "method", label: "Cómo usarla", duration: 240 },
  { id: "close", label: "La decisión", duration: 180 },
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
