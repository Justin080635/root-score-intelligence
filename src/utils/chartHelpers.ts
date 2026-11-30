export interface ChartTickScale {
  min: number;
  max: number;
  ticks: number[];
}

/**
 * Computes clean axis bounds and evenly spaced tick values for positive or mixed series.
 */
export function computeNiceScale(
  values: number[],
  tickCount = 4,
  forceZeroFloor = false,
): ChartTickScale {
  if (values.length === 0) {
    return { min: 0, max: 100, ticks: [0, 25, 50, 75, 100] };
  }

  let rawMin = forceZeroFloor ? 0 : Math.min(...values);
  let rawMax = Math.max(...values);

  if (forceZeroFloor && rawMin > 0) {
    rawMin = 0;
  }

  if (rawMin === rawMax) {
    const pad = rawMax === 0 ? 10 : Math.abs(rawMax) * 0.15;
    rawMin = forceZeroFloor ? 0 : Math.max(0, rawMin - pad);
    rawMax = rawMax + pad;
  }

  const span = rawMax - rawMin;
  const roughStep = span / Math.max(1, tickCount);
  const magnitude = Math.pow(10, Math.floor(Math.log10(roughStep)));
  const normalized = roughStep / magnitude;

  let niceStepFactor = 1;
  if (normalized > 5) niceStepFactor = 10;
  else if (normalized > 2) niceStepFactor = 5;
  else if (normalized > 1) niceStepFactor = 2;

  const step = niceStepFactor * magnitude;
  const niceMin = forceZeroFloor ? 0 : Math.floor(rawMin / step) * step;
  const niceMax = Math.ceil(rawMax / step) * step;

  const ticks: number[] = [];
  for (let current = niceMin; current <= niceMax + step * 0.001; current += step) {
    ticks.push(Number(current.toFixed(4)));
  }

  return {
    min: niceMin,
    max: niceMax,
    ticks,
  };
}

/**
 * Maps a numeric datum into an SVG Y coordinate (top-down canvas).
 */
export function mapValueToSvgY(
  value: number,
  min: number,
  max: number,
  topPad: number,
  plotHeight: number,
): number {
  const span = Math.max(0.0001, max - min);
  const ratio = (value - min) / span;
  return topPad + plotHeight - ratio * plotHeight;
}

/**
 * Formats compact Nigerian Naira or operational quantities cleanly for chart axes.
 */
export function formatCompactAxisValue(value: number, suffix = ''): string {
  const abs = Math.abs(value);
  let formatted: string;
  if (abs >= 1_000_000) {
    formatted = `${(value / 1_000_000).toFixed(abs % 1_000_000 === 0 ? 0 : 1)}M`;
  } else if (abs >= 1_000) {
    formatted = `${(value / 1_000).toFixed(abs % 1_000 === 0 ? 0 : 1)}k`;
  } else if (Number.isInteger(value)) {
    formatted = String(value);
  } else {
    formatted = value.toFixed(1);
  }
  return suffix ? `${formatted}${suffix}` : formatted;
}
