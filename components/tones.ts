// The site's five colours as tones, and which one each icon tile in a row or grid wears.
export type ChartTone = {
  readonly toneClass: string;
  readonly tile: string;
};

const TILE_CLASS =
  "border border-(--tone)/30 bg-[color-mix(in_srgb,var(--tone)_14%,var(--surface))] text-(--tone)";

function buildTone(toneClass: string): ChartTone {
  return { toneClass, tile: `${toneClass} ${TILE_CLASS}` };
}

// Literal class names, so Tailwind finds each one.
const CHART_TONES = {
  1: buildTone("[--tone:var(--chart-1)]"),
  2: buildTone("[--tone:var(--chart-2)]"),
  3: buildTone("[--tone:var(--chart-3)]"),
  4: buildTone("[--tone:var(--chart-4)]"),
  5: buildTone("[--tone:var(--chart-5)]"),
} as const satisfies Record<number, ChartTone>;

const ROW_TONES: readonly ChartTone[] = Object.values(CHART_TONES);

// Five colours repeat inside a two-column grid, so blends of two make it ten.
const CARD_TONES: readonly ChartTone[] = [
  CHART_TONES[1],
  CHART_TONES[3],
  CHART_TONES[2],
  CHART_TONES[5],
  buildTone("[--tone:color-mix(in_srgb,var(--chart-1),var(--chart-3))]"),
  CHART_TONES[4],
  buildTone("[--tone:color-mix(in_srgb,var(--chart-3),var(--chart-5))]"),
  buildTone("[--tone:color-mix(in_srgb,var(--chart-2),var(--chart-4))]"),
  buildTone("[--tone:color-mix(in_srgb,var(--chart-1),var(--chart-4))]"),
  buildTone("[--tone:color-mix(in_srgb,var(--chart-1),var(--chart-5))]"),
];

// Items side by side in a row never share a colour (the owner's design rule).
export function findChartTone(index: number): ChartTone {
  return ROW_TONES[index % ROW_TONES.length] ?? CHART_TONES[1];
}

// Cards side by side never share a colour, in a grid's rows and columns alike.
export function findCardTone(index: number): ChartTone {
  return CARD_TONES[index % CARD_TONES.length] ?? CHART_TONES[1];
}
