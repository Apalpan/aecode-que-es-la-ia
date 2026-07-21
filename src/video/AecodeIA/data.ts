import { SLIDES } from "./slides";

export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;

const rawScenes = SLIDES.map(({ id, label, section, duration }) => ({
  id,
  label,
  section,
  duration,
}));

let cursor = 0;
export const SCENES = rawScenes.map((scene, index) => {
  const current = { ...scene, start: cursor, index };
  cursor += scene.duration;
  return current;
});

export const DURATION_IN_FRAMES = cursor;

export const VAULT_SOURCES = [
  "Temario Diplomado IA · F2–F3",
  "IA — 100 Conceptos Clave · AECODE",
  "Guía AECODE · Dominando la IA",
];
