import { useState } from 'react';
import {
  computeNiceScale,
  formatCompactAxisValue,
  mapValueToSvgY,
} from '../../utils/chartHelpers';

export interface TrendSeries {
  id: string;
  label: string;
  color: string;
  dashed?: boolean;
  unit?: string;
  values: number[];
}

interface TrendLineChartProps {
  labels: string[];
  series: TrendSeries[];
  ariaLabel: string;
  yAxisSuffix?: string;
  forceZeroFloor?: boolean;
  formatValue?: (value: number, series: TrendSeries) => string;
  height?: number;
}

export function TrendLineChart({
  labels,
  series,
  ariaLabel,
  yAxisSuffix = '',
  forceZeroFloor = false,
  formatValue,
  height = 240,
}: TrendLineChartProps) {
  const [activeIndex, setActiveIndex] = useState<number>(
    Math.max(0, labels.length - 1),
  );

  if (labels.length === 0 || series.length === 0) {
    return null;
  }

  const allValues = series.flatMap((s) => s.values);
  const scale = computeNiceScale(allValues, 4, forceZeroFloor);

  const svgWidth = 640;
  const svgHeight = height;
  const leftPad = 48;
  const rightPad = 20;
  const topPad = 16;
  const bottomPad = 34;
  const plotWidth = svgWidth - leftPad - rightPad;
  const plotHeight = svgHeight - topPad - bottomPad;

  const safeActiveIndex = Math.min(activeIndex, labels.length - 1);

  const getX = (idx: number) => {
    if (labels.length <= 1) return leftPad + plotWidth / 2;
    return leftPad + (idx / (labels.length - 1)) * plotWidth;
  };

  const activeX = getX(safeActiveIndex);

  return (
    <div className="space-y-3">
      {/* Interactive Active Point Readout Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#DDE3DD] bg-[#F7F6F0]/80 px-3.5 py-2.5 text-xs">
        <div className="flex items-center gap-2">
          <span className="font-[family-name:var(--font-mono)] font-semibold text-[#174B3A]">
            {labels[safeActiveIndex]}
          </span>
          <span className="text-[#4A5851]">· Selected interval</span>
        </div>
        <div className="flex flex-wrap items-center gap-4">
          {series.map((s) => {
            const val = s.values[safeActiveIndex];
            const display =
              val === undefined
                ? '--'
                : formatValue
                  ? formatValue(val, s)
                  : `${val.toLocaleString('en-NG')}${s.unit ? ` ${s.unit}` : yAxisSuffix}`;
            return (
              <div key={s.id} className="inline-flex items-center gap-1.5">
                {s.dashed ? (
                  <span
                    className="inline-block h-0.5 w-3.5 border-t-2 border-dashed"
                    style={{ borderColor: s.color }}
                    aria-hidden="true"
                  />
                ) : (
                  <span
                    className="inline-block h-2 w-2 rounded-xs"
                    style={{ backgroundColor: s.color }}
                    aria-hidden="true"
                  />
                )}
                <span className="text-[#4A5851]">{s.label}:</span>
                <span className="font-[family-name:var(--font-mono)] font-semibold text-[#202B27] tabular-nums">
                  {display}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Responsive SVG Line Chart */}
      <div className="relative w-full overflow-x-auto">
        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="h-auto w-full min-w-[440px]"
          role="img"
          aria-label={ariaLabel}
        >
          {/* Horizontal gridlines + Y-axis labels */}
          {scale.ticks.map((tick) => {
            const y = mapValueToSvgY(
              tick,
              scale.min,
              scale.max,
              topPad,
              plotHeight,
            );
            return (
              <g key={tick}>
                <line
                  x1={leftPad}
                  x2={svgWidth - rightPad}
                  y1={y}
                  y2={y}
                  stroke="#DDE3DD"
                  strokeDasharray={tick === scale.min ? undefined : '3 4'}
                  strokeWidth={1}
                />
                <text
                  x={leftPad - 8}
                  y={y + 4}
                  textAnchor="end"
                  className="fill-[#4A5851] font-[family-name:var(--font-mono)] text-[10px] tabular-nums"
                >
                  {formatCompactAxisValue(tick, yAxisSuffix)}
                </text>
              </g>
            );
          })}

          {/* Vertical inspection guide on active period */}
          <line
            x1={activeX}
            x2={activeX}
            y1={topPad}
            y2={topPad + plotHeight}
            stroke="#174B3A"
            strokeOpacity={0.22}
            strokeDasharray="3 3"
            strokeWidth={1.25}
          />

          {/* Area fill under primary series (first solid series) */}
          {series[0] && series[0].values.length > 1 ? (() => {
            const pts = series[0].values.map((v, i) => {
              const x = getX(i);
              const y = mapValueToSvgY(v, scale.min, scale.max, topPad, plotHeight);
              return `${x.toFixed(1)},${y.toFixed(1)}`;
            });
            const baseY = (topPad + plotHeight).toFixed(1);
            const firstX = getX(0).toFixed(1);
            const lastX = getX(series[0].values.length - 1).toFixed(1);
            return (
              <polygon
                points={`${firstX},${baseY} ${pts.join(' ')} ${lastX},${baseY}`}
                fill={series[0].color}
                fillOpacity={0.07}
              />
            );
          })() : null}

          {/* Data polylines */}
          {series.map((s) => {
            const points = s.values
              .map((v, i) => {
                const x = getX(i);
                const y = mapValueToSvgY(
                  v,
                  scale.min,
                  scale.max,
                  topPad,
                  plotHeight,
                );
                return `${x.toFixed(1)},${y.toFixed(1)}`;
              })
              .join(' ');
            return (
              <polyline
                key={s.id}
                fill="none"
                stroke={s.color}
                strokeWidth={2.25}
                strokeDasharray={s.dashed ? '6 4' : undefined}
                strokeLinecap="round"
                strokeLinejoin="round"
                points={points}
              />
            );
          })}

          {/* Interactive period hit columns + point markers */}
          {labels.map((label, idx) => {
            const x = getX(idx);
            const colWidth =
              labels.length <= 1 ? plotWidth : plotWidth / labels.length;
            const isSelected = idx === safeActiveIndex;

            return (
              <g key={label}>
                {/* X-axis tick label */}
                <text
                  x={x}
                  y={svgHeight - 10}
                  textAnchor="middle"
                  className={`font-[family-name:var(--font-mono)] text-[10px] ${
                    isSelected ? 'fill-[#174B3A] font-semibold' : 'fill-[#4A5851]'
                  }`}
                >
                  {label}
                </text>

                {/* Data nodes for each series */}
                {series.map((s) => {
                  const val = s.values[idx];
                  if (val === undefined) return null;
                  const y = mapValueToSvgY(
                    val,
                    scale.min,
                    scale.max,
                    topPad,
                    plotHeight,
                  );
                  return (
                    <circle
                      key={`${s.id}-${label}`}
                      cx={x}
                      cy={y}
                      r={isSelected ? 4.5 : 3}
                      fill={isSelected ? s.color : '#FFFFFF'}
                      stroke={s.color}
                      strokeWidth={2}
                    />
                  );
                })}

                {/* Transparent interactive hit zone */}
                <rect
                  x={Math.max(leftPad, x - colWidth / 2)}
                  y={topPad}
                  width={colWidth}
                  height={plotHeight + 24}
                  fill="transparent"
                  className="cursor-pointer focus:outline-none"
                  tabIndex={0}
                  role="button"
                  aria-label={`Inspect ${label}`}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveIndex(idx);
                    }
                  }}
                />
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

export interface BarComparisonDatum {
  id: string;
  label: string;
  sublabel?: string;
  value: number;
  displayValue: string;
  color: string;
  secondaryValue?: number;
  secondaryDisplay?: string;
  secondaryColor?: string;
}

interface ComparisonBarChartProps {
  items: BarComparisonDatum[];
  ariaLabel: string;
  primarySeriesLabel?: string;
  secondarySeriesLabel?: string;
  selectedId?: string | null;
  onSelect?: (id: string) => void;
}

export function ComparisonBarChart({
  items,
  ariaLabel,
  primarySeriesLabel,
  secondarySeriesLabel,
  selectedId,
  onSelect,
}: ComparisonBarChartProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  if (items.length === 0) return null;

  const maxValue = Math.max(
    1,
    ...items.flatMap((d) => [d.value, d.secondaryValue ?? 0]),
  );

  const activeId = hoveredId ?? selectedId ?? items[0]?.id;
  const activeItem = items.find((i) => i.id === activeId) ?? items[0];

  return (
    <div className="space-y-3" role="region" aria-label={ariaLabel}>
      <div className="space-y-2.5">
        {items.map((item) => {
          const isActive = item.id === activeItem?.id;
          const primaryWidthPct = Math.max(4, Math.round((item.value / maxValue) * 100));
          const secondaryWidthPct =
            item.secondaryValue !== undefined
              ? Math.max(4, Math.round((item.secondaryValue / maxValue) * 100))
              : null;

          return (
            <button
              key={item.id}
              type="button"
              onMouseEnter={() => setHoveredId(item.id)}
              onMouseLeave={() => setHoveredId(null)}
              onFocus={() => setHoveredId(item.id)}
              onClick={() => onSelect?.(item.id)}
              className={`block w-full rounded-xl border p-3 text-left transition-all duration-150 ${
                isActive
                  ? 'border-[#174B3A]/40 bg-[#E9EFE8]/55 shadow-xs'
                  : 'border-[#DDE3DD]/85 bg-white hover:border-[#347C65]/40'
              }`}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                <div>
                  <span className="font-semibold text-[#202B27]">
                    {item.label}
                  </span>
                  {item.sublabel ? (
                    <span className="ml-2 text-[#4A5851]">{item.sublabel}</span>
                  ) : null}
                </div>
                <span className="font-[family-name:var(--font-mono)] font-semibold text-[#174B3A] tabular-nums">
                  {primarySeriesLabel ? `${primarySeriesLabel}: ` : ''}
                  {item.displayValue}
                </span>
              </div>

              <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[#E9EFE8]">
                <div
                  className="h-full rounded-full transition-[width] duration-300"
                  style={{
                    width: `${primaryWidthPct}%`,
                    backgroundColor: item.color,
                  }}
                />
              </div>

              {secondaryWidthPct !== null && item.secondaryDisplay ? (
                <div className="mt-1.5 space-y-1">
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[#F7F6F0]">
                    <div
                      className="h-full rounded-full transition-[width] duration-300"
                      style={{
                        width: `${secondaryWidthPct}%`,
                        backgroundColor: item.secondaryColor ?? '#D9A441',
                      }}
                    />
                  </div>
                  <p className="text-right font-[family-name:var(--font-mono)] text-[11px] text-[#4A5851] tabular-nums">
                    {secondarySeriesLabel ? `${secondarySeriesLabel}: ` : ''}
                    {item.secondaryDisplay}
                  </p>
                </div>
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}
