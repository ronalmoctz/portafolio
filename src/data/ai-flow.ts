// Steps of the "guided reasoning" diagram: every step opens one mini window tied to a marker.
// Coordinates are in the diagram's own 940x560 design space; the component scales it to fit.

export const CANVAS = { width: 940, height: 560 };
export const CARD = { width: 214, height: 184 };
export const MAX_LINE = 30; // characters that fit one card line at the card's mono size

type Copy = { es: string; en: string };
type Point = { x: number; y: number };

export type Step = {
  id: string;
  chapter: number;
  marker: Point;
  card: Point;
  title: Copy;
  lines: { es: string[]; en: string[] };
};

export const chapters: Copy[] = [
  { es: "El humano al mando", en: "Human in charge" },
  { es: "Contexto para la IA", en: "Context for the AI" },
  { es: "Entrega y operación", en: "Delivery and operations" },
];

export const steps: Step[] = [
  {
    id: "analyst", chapter: 0, marker: { x: 105, y: 300 }, card: { x: 10, y: 112 },
    title: { es: "EL HUMANO DECIDE", en: "HUMANS DECIDE" },
    lines: {
      es: ["Estrategia y reglas de negocio", "Valida y revisa resultados", "La IA no toma decisiones"],
      en: ["Strategy and business rules", "Validates and reviews output", "AI never makes the call"],
    },
  },
  {
    id: "agent", chapter: 0, marker: { x: 363, y: 222 }, card: { x: 130, y: 0 },
    title: { es: "ANÁLISIS ASISTIDO", en: "ASSISTED ANALYSIS" },
    lines: {
      es: ["Perfila y explora los datos", "Propone SQL y PySpark", "Explica hallazgos, no decide"],
      en: ["Profiles and explores data", "Drafts SQL and PySpark", "Explains, never decides"],
    },
  },
  {
    id: "skills", chapter: 1, marker: { x: 322, y: 268 }, card: { x: 40, y: 60 },
    title: { es: "SKILLS", en: "SKILLS" },
    lines: {
      es: ["Conocimiento empaquetado", "Patrones y estilo del equipo", "Código de mayor calidad"],
      en: ["Packaged know-how", "Team patterns and style", "Higher-quality code"],
    },
  },
  {
    id: "mcp", chapter: 1, marker: { x: 404, y: 268 }, card: { x: 470, y: 10 },
    title: { es: "MCP Y AGENTES", en: "MCP AND AGENTS" },
    lines: {
      es: ["Conecta datos y herramientas", "Agentes con tareas acotadas", "Contexto real, no supuestos"],
      en: ["Connects data and tools", "Agents with scoped tasks", "Real context, no guessing"],
    },
  },
  {
    id: "rules", chapter: 1, marker: { x: 363, y: 372 }, card: { x: 30, y: 360 },
    title: { es: "INSTRUCCIONES", en: "INSTRUCTIONS" },
    lines: {
      es: ["Buenas prácticas de prompting", "Google · OpenAI · Anthropic", "Reglas claras + ejemplos"],
      en: ["Prompting best practices", "Google · OpenAI · Anthropic", "Clear rules + examples"],
    },
  },
  {
    id: "pipelines", chapter: 2, marker: { x: 651, y: 222 }, card: { x: 470, y: 0 },
    title: { es: "ENGINES Y PIPELINES", en: "ENGINES AND PIPELINES" },
    lines: {
      es: ["Scripts en Python y PySpark", "Engines reutilizables", "Cada PR lo revisa un humano"],
      en: ["Python and PySpark scripts", "Reusable engines", "A human reviews every PR"],
    },
  },
  {
    id: "tests", chapter: 2, marker: { x: 651, y: 490 }, card: { x: 716, y: 300 },
    title: { es: "TESTS AUTOMATIZADOS", en: "AUTOMATED TESTS" },
    lines: {
      es: ["Cada cambio se prueba", "Datos validados antes de usar", "CI antes de producción"],
      en: ["Every change is tested", "Data validated before use", "CI before production"],
    },
  },
  {
    id: "aws", chapter: 2, marker: { x: 825, y: 222 }, card: { x: 716, y: 0 },
    title: { es: "AWS EN PRODUCCIÓN", en: "AWS IN PRODUCTION" },
    lines: {
      es: ["Jobs programados en AWS", "Entorno gestionado: SageMaker", "Monitoreo con CloudWatch"],
      en: ["Scheduled jobs on AWS", "Managed by SageMaker", "Monitored with CloudWatch"],
    },
  },
];

// Where the connector leaves the card: the edge facing the marker, slid toward it.
export function connector(step: Step) {
  const { card, marker } = step;
  const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
  const right = card.x + CARD.width, bottom = card.y + CARD.height;
  let from: Point;
  if (marker.y >= bottom) from = { x: clamp(marker.x, card.x + 16, right - 16), y: bottom };
  else if (marker.y <= card.y) from = { x: clamp(marker.x, card.x + 16, right - 16), y: card.y };
  else if (marker.x >= right) from = { x: right, y: clamp(marker.y, card.y + 16, bottom - 16) };
  else from = { x: card.x, y: clamp(marker.y, card.y + 16, bottom - 16) };
  return { x1: from.x, y1: from.y, x2: marker.x, y2: marker.y };
}
