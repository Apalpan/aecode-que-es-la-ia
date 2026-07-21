export type Accent = "violet" | "blue" | "green" | "navy" | "amber";

export type Metric = {
  value: string;
  label: string;
  accent?: Accent;
};

export type SlideDefinition = {
  id: string;
  label: string;
  section: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  duration: number;
  visual:
    | "cover"
    | "adoption"
    | "skills"
    | "peru"
    | "aec"
    | "definition"
    | "taxonomy"
    | "modes"
    | "chess"
    | "opportunities"
    | "prompt"
    | "assistants"
    | "knowledge"
    | "research"
    | "vibe"
    | "loop"
    | "automation"
    | "automation-tools"
    | "business"
    | "projects"
    | "skanska"
    | "ml"
    | "vision"
    | "guacamaya"
    | "agent-ladder"
    | "multiagent"
    | "maturity"
    | "learning"
    | "support"
    | "outcomes";
  metrics?: readonly Metric[];
  items?: readonly string[];
  tags?: readonly string[];
  source?: string;
  sourceUrl?: string;
};

export const SLIDES = [
  {
    id: "cover",
    label: "El punto de partida",
    section: "Mercado",
    eyebrow: "SESIÓN 0 · DIPLOMADO IA APLICADA AL SECTOR AEC",
    title: "La IA ya está cambiando cómo diseñamos, construimos y decidimos.",
    subtitle: "El siguiente cambio no es una herramienta. Es una nueva forma de trabajar.",
    duration: 270,
    visual: "cover",
    tags: ["100 horas", "10 módulos", "proyecto implementable"],
  },
  {
    id: "adoption",
    label: "La adopción aceleró",
    section: "Mercado",
    eyebrow: "EL CAMBIO YA OCURRIÓ",
    title: "La IA pasó de experimento a infraestructura de trabajo.",
    duration: 240,
    visual: "adoption",
    metrics: [
      { value: "55%", label: "organizaciones · 2023", accent: "navy" },
      { value: "78%", label: "organizaciones · 2024", accent: "blue" },
      { value: "88%", label: "organizaciones · 2025", accent: "green" },
    ],
    source: "Stanford HAI · AI Index 2026",
    sourceUrl: "https://hai.stanford.edu/ai-index/2026-ai-index-report/economy",
  },
  {
    id: "skills",
    label: "Cambian las habilidades",
    section: "Mercado",
    eyebrow: "EL MERCADO NO ESPERA",
    title: "El trabajo cambia antes que los cargos.",
    duration: 240,
    visual: "skills",
    metrics: [
      { value: "86%", label: "espera que la IA transforme su negocio", accent: "violet" },
      { value: "39%", label: "de las habilidades cambiará hacia 2030", accent: "blue" },
      { value: "77%", label: "planea capacitar a su fuerza laboral", accent: "green" },
    ],
    subtitle: "El humano no compite en velocidad; compite en criterio.",
    source: "World Economic Forum · Future of Jobs 2025",
    sourceUrl: "https://www.weforum.org/publications/the-future-of-jobs-report-2025/",
  },
  {
    id: "peru-market",
    label: "Perú acelera",
    section: "Mercado",
    eyebrow: "SEÑALES DESDE PERÚ",
    title: "La inversión avanza. La brecha está en el talento.",
    duration: 240,
    visual: "peru",
    metrics: [
      { value: "70%", label: "aumentará su presupuesto de IA", accent: "violet" },
      { value: "2.5×", label: "retorno promedio reportado", accent: "green" },
      { value: "55%", label: "se preocupa por la falta de habilidades", accent: "amber" },
    ],
    source: "Microsoft + IDC · Grandes empresas peruanas, 2024",
    sourceUrl: "https://news.microsoft.com/es-xl/estudio-de-microsoft-revela-que-el-70-de-las-grandes-empresas-peruanas-incrementara-su-presupuesto-de-ia-en-los-proximos-dos-anos/",
  },
  {
    id: "aec-moment",
    label: "El momento AEC",
    section: "Mercado",
    eyebrow: "ARQUITECTURA · INGENIERÍA · CONSTRUCCIÓN",
    title: "Del software aislado a sistemas que observan, predicen y actúan.",
    duration: 240,
    visual: "aec",
    metrics: [{ value: "68%", label: "de líderes AECO cree que la IA mejorará su industria", accent: "green" }],
    items: ["documentos", "BIM", "obra", "costos", "riesgos", "decisiones"],
    source: "Autodesk · State of Design & Make 2025",
    sourceUrl: "https://www.autodesk.com/design-make/research/state-of-design-and-make-2025/industry",
  },
  {
    id: "what-is-ai",
    label: "Qué es IA",
    section: "Fundamentos",
    eyebrow: "MÓDULO 01 · FUNDAMENTOS ESTRATÉGICOS",
    title: "IA es un sistema que aprende patrones para producir una salida útil.",
    duration: 240,
    visual: "definition",
    items: ["datos", "patrones", "objetivo", "resultado"],
  },
  {
    id: "ai-map",
    label: "El mapa de la IA",
    section: "Fundamentos",
    eyebrow: "UN MAPA PARA NO CONFUNDIR CONCEPTOS",
    title: "Cada capa amplía lo que una máquina puede aprender y producir.",
    duration: 240,
    visual: "taxonomy",
    items: ["Inteligencia Artificial", "Machine Learning", "Deep Learning", "IA Generativa"],
  },
  {
    id: "three-modes",
    label: "Tres modos",
    section: "Fundamentos",
    eyebrow: "TRES FORMAS DE CREAR VALOR",
    title: "Predecir. Generar. Actuar.",
    duration: 240,
    visual: "modes",
    items: ["Predictiva · anticipa retrasos", "Generativa · crea informes y alternativas", "Agéntica · ejecuta un flujo con herramientas"],
  },
  {
    id: "move-37",
    label: "La jugada 37",
    section: "Fundamentos",
    eyebrow: "ALPHAGO · SEÚL, 2016",
    title: "Una jugada que parecía un error cambió la forma de imaginar la IA.",
    subtitle: "La máquina no copió una jugada humana: encontró una posibilidad que casi nadie veía.",
    duration: 270,
    visual: "chess",
    metrics: [
      { value: "200M+", label: "personas siguieron el duelo", accent: "violet" },
      { value: "10¹⁷⁰", label: "posiciones posibles en Go", accent: "blue" },
    ],
    source: "Google DeepMind · 10 años de AlphaGo, 2026",
    sourceUrl: "https://deepmind.google/blog/10-years-of-alphago/",
  },
  {
    id: "opportunity-map",
    label: "Elegir el problema",
    section: "Fundamentos",
    eyebrow: "PRIMER CRITERIO PROFESIONAL",
    title: "No empieces por la herramienta. Empieza por el problema.",
    duration: 225,
    visual: "opportunities",
    items: ["problema", "dato disponible", "decisión", "impacto", "riesgo"],
    subtitle: "Entregable: mapa priorizado de oportunidades AI–AEC.",
  },
  {
    id: "prompt-engineering",
    label: "Prompt Engineering",
    section: "Productividad",
    eyebrow: "MÓDULO 02 · PRODUCTIVIDAD PROFESIONAL",
    title: "Un buen prompt diseña las condiciones de una buena respuesta.",
    duration: 240,
    visual: "prompt",
    items: ["rol", "contexto", "tarea", "formato", "restricciones", "validación"],
  },
  {
    id: "assistant-battle",
    label: "Batalla de asistentes",
    section: "Productividad",
    eyebrow: "LA MEJOR HERRAMIENTA DEPENDE DE LA TAREA",
    title: "Comparar por evidencia, no por preferencia.",
    duration: 240,
    visual: "assistants",
    tags: ["ChatGPT", "Claude", "Gemini", "Perplexity", "NotebookLM"],
    items: ["razonamiento", "documentos", "búsqueda", "código", "multimodalidad"],
  },
  {
    id: "knowledge-hub",
    label: "Conocimiento conectado",
    section: "Conocimiento",
    eyebrow: "MÓDULO 03 · DOCUMENTOS E INVESTIGACIÓN",
    title: "Tus documentos pueden convertirse en un sistema consultable.",
    duration: 240,
    visual: "knowledge",
    items: ["PDF", "normas", "contratos", "actas", "papers", "hojas de cálculo"],
    subtitle: "Buscar, comparar y responder con trazabilidad.",
  },
  {
    id: "research-flow",
    label: "Investigar con evidencia",
    section: "Conocimiento",
    eyebrow: "DE FUENTES DISPERSAS A UNA DECISIÓN",
    title: "La respuesta importa. La trazabilidad decide si puede usarse.",
    duration: 225,
    visual: "research",
    items: ["buscar", "extraer", "contrastar", "citar", "recomendar"],
  },
  {
    id: "vibe-coding",
    label: "Vibe Coding",
    section: "Producto",
    eyebrow: "MÓDULO 04 · PRODUCTO DIGITAL",
    title: "Del lenguaje natural al software funcional.",
    duration: 240,
    visual: "vibe",
    tags: ["Codex", "Claude Code", "Replit", "Lovable", "Streamlit"],
    items: ["dashboards", "reportes", "APIs", "prototipos", "agentes"],
  },
  {
    id: "loop-engineering",
    label: "Loop Engineering",
    section: "Producto",
    eyebrow: "CONSTRUIR ES ITERAR CON EVIDENCIA",
    title: "La calidad aparece en el loop, no en el primer prompt.",
    duration: 225,
    visual: "loop",
    items: ["definir", "construir", "probar", "observar", "mejorar"],
  },
  {
    id: "automation-flow",
    label: "Automatizar un proceso",
    section: "Automatización",
    eyebrow: "MÓDULO 05 · WORKFLOWS CON IA",
    title: "Una automatización útil conecta una señal con un resultado verificable.",
    duration: 240,
    visual: "automation",
    items: ["trigger", "datos", "lógica", "IA", "acción", "registro"],
  },
  {
    id: "automation-tools",
    label: "Elegir la plataforma",
    section: "Automatización",
    eyebrow: "MAKE · N8N · POWER AUTOMATE",
    title: "La plataforma correcta depende del control, el ecosistema y la escala.",
    duration: 225,
    visual: "automation-tools",
    items: ["Make · velocidad visual", "n8n · control y extensibilidad", "Power Automate · ecosistema Microsoft"],
  },
  {
    id: "business-aec",
    label: "Negocio AEC",
    section: "Aplicación AEC",
    eyebrow: "MÓDULO 06 · MARKETING, VENTAS Y MARCA",
    title: "La IA también transforma cómo una empresa encuentra, convence y atiende clientes.",
    duration: 240,
    visual: "business",
    items: ["contenido", "prospección", "propuesta", "seguimiento", "portafolio"],
  },
  {
    id: "projects-aec",
    label: "Proyectos AEC",
    section: "Aplicación AEC",
    eyebrow: "MÓDULO 07 · BIM, LEAN, VDC, PMI Y OBRA",
    title: "Más información no basta. Hay que convertirla en control.",
    duration: 240,
    visual: "projects",
    items: ["BIM", "cronograma", "costos", "avance", "riesgos", "coordinación"],
  },
  {
    id: "skanska-case",
    label: "Caso Skanska",
    section: "Aplicación AEC",
    eyebrow: "CASO REAL · CONSTRUCCIÓN",
    title: "De 40 horas de revisión a 10 minutos de control.",
    subtitle: "IA para extraer datos de facturas; el equipo revisa solo las excepciones.",
    duration: 255,
    visual: "skanska",
    metrics: [
      { value: "40 h", label: "proceso manual trimestral", accent: "navy" },
      { value: "10 min", label: "workflow automatizado", accent: "green" },
      { value: ">90%", label: "precisión de extracción", accent: "blue" },
    ],
    source: "Skanska USA · Innovation with Impact",
    sourceUrl: "https://interactive.usa.skanska.com/skanska/innovation-with-impact/p/2",
  },
  {
    id: "machine-learning",
    label: "Machine Learning",
    section: "IA técnica",
    eyebrow: "MÓDULO 08 · DATOS DE PROYECTOS",
    title: "Un modelo no adivina: aprende una relación y la somete a una métrica.",
    duration: 240,
    visual: "ml",
    items: ["problema", "datos", "features", "modelo", "métrica", "decisión"],
    subtitle: "Ejemplo: clasificar un proyecto como adelantado, normal o retrasado.",
  },
  {
    id: "computer-vision",
    label: "Computer Vision",
    section: "IA técnica",
    eyebrow: "MÓDULO 09 · SEGURIDAD, AVANCE Y CALIDAD",
    title: "Una imagen puede convertirse en evidencia operativa.",
    duration: 240,
    visual: "vision",
    items: ["clasificar", "detectar", "segmentar", "medir"],
    tags: ["EPP", "grietas", "maquinaria", "avance", "calidad"],
  },
  {
    id: "guacamaya-peru",
    label: "Caso Guacamaya Perú",
    section: "IA técnica",
    eyebrow: "CASO REAL · PERÚ",
    title: "IA para observar millones de señales del territorio peruano.",
    subtitle: "Imágenes satelitales, bioacústica y cámaras trampa para detectar amenazas ambientales.",
    duration: 255,
    visual: "guacamaya",
    metrics: [
      { value: "90%", label: "menos esfuerzo humano de análisis", accent: "green" },
      { value: "67.6M ha", label: "de bosque húmedo amazónico", accent: "blue" },
    ],
    source: "MINAM + Microsoft AI for Good Lab · 2025",
    sourceUrl: "https://news.microsoft.com/es-xl/microsoft-y-el-ministerio-del-ambiente-de-peru-presentan-la-adhesion-del-pais-al-proyecto-guacamaya-que-utiliza-inteligencia-artificial-para-monitorear-ecosistemas/",
  },
  {
    id: "agent-ladder",
    label: "Asistentes y agentes",
    section: "Agentes",
    eyebrow: "MÓDULO 10 · AGENTES Y ESTRATEGIA",
    title: "Responder es distinto de ejecutar.",
    duration: 240,
    visual: "agent-ladder",
    items: ["Chatbot · responde", "Asistente · responde con contexto y herramientas", "Agente · planifica, ejecuta y verifica"],
  },
  {
    id: "multiagent-team",
    label: "Team de agentes",
    section: "Agentes",
    eyebrow: "SISTEMAS MULTIAGENTE",
    title: "Un equipo de agentes divide el trabajo y cruza resultados.",
    duration: 240,
    visual: "multiagent",
    items: ["orquestador", "investigador", "analista", "builder", "revisor"],
    subtitle: "El humano define límites, evidencia y decisión final.",
  },
  {
    id: "ai-first-native",
    label: "AI First → AI Native",
    section: "Estrategia",
    eyebrow: "MADUREZ ORGANIZACIONAL",
    title: "Usar IA mejora tareas. Rediseñar el sistema cambia la empresa.",
    duration: 240,
    visual: "maturity",
    items: ["Asistido · IA en tareas puntuales", "AI First · IA en procesos críticos", "AI Native · datos, agentes y automatización desde el núcleo"],
  },
  {
    id: "learning-experience",
    label: "Aprender haciendo",
    section: "Experiencia",
    eyebrow: "LA EXPERIENCIA DEL DIPLOMADO",
    title: "Cada concepto termina en una práctica o un entregable.",
    duration: 240,
    visual: "learning",
    items: ["casos de Perú y el mundo", "laboratorio práctico", "docentes internacionales + AMA", "proyecto implementable"],
  },
  {
    id: "always-on",
    label: "Aprendizaje continuo",
    section: "Experiencia",
    eyebrow: "ANTES, DURANTE Y DESPUÉS DE CLASE",
    title: "El aprendizaje continúa cuando termina la sesión.",
    duration: 240,
    visual: "support",
    items: ["agente del diplomado 24/7", "asistente en WhatsApp", "resumen + grabación + transcripción", "PDF + prompts + quiz + flashcards", "biblioteca premium", "comunidad y mentorías"],
  },
  {
    id: "outcomes",
    label: "Evidencia profesional",
    section: "Resultado",
    eyebrow: "EL RESULTADO NO ES SOLO UN CERTIFICADO",
    title: "Terminas con evidencia de lo que sabes construir.",
    duration: 285,
    visual: "outcomes",
    items: ["proyectos y automatizaciones", "agentes implementados", "insignias verificables", "portafolio profesional", "evaluación por competencias", "dashboard de progreso, XP y logros"],
    subtitle: "La ventaja no será usar IA. Será entender mejor el problema y convertirlo en un sistema inteligente.",
  },
] as const satisfies readonly SlideDefinition[];

export const SOURCES = SLIDES.filter(
  (slide): slide is (typeof SLIDES)[number] & { source: string; sourceUrl: string } =>
    "source" in slide && "sourceUrl" in slide,
).map(({ source, sourceUrl }) => ({ source, sourceUrl }));
