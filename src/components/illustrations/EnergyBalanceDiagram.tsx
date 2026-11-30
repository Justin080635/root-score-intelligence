import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';

interface EnergyBalanceDiagramProps {
  isIllustrative?: boolean;
  recordCount?: number;
  intensityDisplay?: string;
}

const ENERGY_NODES = [
  {
    id: 'grid',
    shortLabel: 'Grid (kWh)',
    title: 'Grid Electricity (kWh)',
    detail:
      'Recorded strictly in kilowatt-hours (kWh) from DisCo meter readings or prepaid utility vouchers without mixing fuel units.',
  },
  {
    id: 'diesel',
    shortLabel: 'Diesel (Litres)',
    title: 'Diesel Generator (Litres)',
    detail:
      'Recorded strictly in litres and run-hours so backup generation cost and outage exposure remain transparent.',
  },
  {
    id: 'thermal',
    shortLabel: 'Thermal Fuel',
    title: 'Thermal Process Fuel (kg / Litres)',
    detail:
      'LPG, biomass, or dryer fuel logged by operational stage (drying & heating) separately from electrical loads.',
  },
  {
    id: 'intensity',
    shortLabel: 'Unit Intensity',
    title: 'Backend Unit Energy Intensity',
    detail:
      'Backend intelligence converts verified carriers into unified kWh-equivalent per metric tonne of finished product.',
  },
] as const;

export function EnergyBalanceDiagram({
  isIllustrative = false,
  recordCount,
  intensityDisplay,
}: EnergyBalanceDiagramProps) {
  const [activeNode, setActiveNode] = useState<(typeof ENERGY_NODES)[number]['id']>('intensity');
  const shouldReduceMotion = useReducedMotion();
  const current = ENERGY_NODES.find((n) => n.id === activeNode) ?? ENERGY_NODES[3];

  return (
    <figure className="w-full space-y-3">
      <div className="w-full overflow-x-auto rounded-2xl border border-[#DDE3DD] bg-[#F7F6F0] p-2 sm:p-3">
        <svg
          viewBox="0 0 760 214"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-auto min-w-[580px] w-full"
          role="img"
          aria-label="Energy balance diagram combining grid electricity, diesel generator fuel, and thermal fuel into facility loads and unit energy intensity"
        >
          <defs>
            <linearGradient id="rs-en-canvas" x1="0" y1="0" x2="760" y2="214" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FAF9F5" />
              <stop offset="100%" stopColor="#EFF3EE" />
            </linearGradient>
            <linearGradient id="rs-en-hub" x1="304" y1="56" x2="474" y2="156" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#174B3A" />
              <stop offset="100%" stopColor="#266450" />
            </linearGradient>
            <filter id="rs-en-shadow" x="-10%" y="-10%" width="120%" height="130%">
              <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#174B3A" floodOpacity="0.08" />
            </filter>
          </defs>

          <rect
            x="1"
            y="1"
            width="758"
            height="212"
            rx="12"
            fill="url(#rs-en-canvas)"
            stroke="#DDE3DD"
          />

          {/* Paths from sources to facility load */}
          <path
            d="M 198 46 C 245 46, 255 86, 304 86"
            stroke="#347C65"
            strokeWidth={activeNode === 'grid' ? 8 : 6}
            strokeOpacity={activeNode === 'grid' ? 0.45 : 0.28}
            strokeLinecap="round"
          />
          <path
            d="M 198 106 H 304"
            stroke="#D9A441"
            strokeWidth={activeNode === 'diesel' ? 10 : 8}
            strokeOpacity={activeNode === 'diesel' ? 0.5 : 0.34}
            strokeLinecap="round"
          />
          <path
            d="M 198 166 C 245 166, 255 126, 304 126"
            stroke="#C96C55"
            strokeWidth={activeNode === 'thermal' ? 8 : 6}
            strokeOpacity={activeNode === 'thermal' ? 0.45 : 0.28}
            strokeLinecap="round"
          />
          <path
            d="M 474 106 H 552"
            stroke="#174B3A"
            strokeWidth={activeNode === 'intensity' ? 14 : 11}
            strokeOpacity={activeNode === 'intensity' ? 0.38 : 0.22}
            strokeLinecap="round"
          />

          {!shouldReduceMotion ? (
            <motion.path
              d="M 474 106 H 552"
              stroke="#174B3A"
              strokeWidth="2.5"
              strokeDasharray="6 14"
              strokeLinecap="round"
              animate={{ strokeDashoffset: [0, -20] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
              opacity={0.45}
            />
          ) : null}

          {/* Source 1: Grid */}
          <g
            role="button"
            tabIndex={0}
            className="cursor-pointer outline-none"
            onClick={() => setActiveNode('grid')}
            onMouseEnter={() => setActiveNode('grid')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActiveNode('grid');
              }
            }}
          >
            <rect
              x="24"
              y="24"
              width="174"
              height="46"
              rx="9"
              fill="#FFFFFF"
              stroke={activeNode === 'grid' ? '#174B3A' : '#347C65'}
              strokeWidth={activeNode === 'grid' ? 2.2 : 1.4}
              filter="url(#rs-en-shadow)"
            />
            <text
              x="38"
              y="44"
              fill="#202B27"
              fontSize="12"
              fontWeight="600"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              Grid electricity
            </text>
            <text
              x="38"
              y="61"
              fill="#4A5851"
              fontSize="11"
              fontFamily="IBM Plex Mono, monospace"
            >
              kWh · DisCo tariff
            </text>
          </g>

          {/* Source 2: Diesel */}
          <g
            role="button"
            tabIndex={0}
            className="cursor-pointer outline-none"
            onClick={() => setActiveNode('diesel')}
            onMouseEnter={() => setActiveNode('diesel')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActiveNode('diesel');
              }
            }}
          >
            <rect
              x="24"
              y="84"
              width="174"
              height="46"
              rx="9"
              fill="#FDF7EA"
              stroke={activeNode === 'diesel' ? '#6E4B0A' : '#D9A441'}
              strokeWidth={activeNode === 'diesel' ? 2.2 : 1.4}
              filter="url(#rs-en-shadow)"
            />
            <text
              x="38"
              y="104"
              fill="#6E4B0A"
              fontSize="12"
              fontWeight="600"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              Diesel generator
            </text>
            <text
              x="38"
              y="121"
              fill="#6E4B0A"
              fontSize="11"
              fontFamily="IBM Plex Mono, monospace"
            >
              Litres · Run-hrs
            </text>
          </g>

          {/* Source 3: Thermal */}
          <g
            role="button"
            tabIndex={0}
            className="cursor-pointer outline-none"
            onClick={() => setActiveNode('thermal')}
            onMouseEnter={() => setActiveNode('thermal')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActiveNode('thermal');
              }
            }}
          >
            <rect
              x="24"
              y="144"
              width="174"
              height="46"
              rx="9"
              fill="#FFFFFF"
              stroke={activeNode === 'thermal' ? '#174B3A' : '#DDE3DD'}
              strokeWidth={activeNode === 'thermal' ? 2.2 : 1.4}
              filter="url(#rs-en-shadow)"
            />
            <text
              x="38"
              y="164"
              fill="#202B27"
              fontSize="12"
              fontWeight="600"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              Thermal process fuel
            </text>
            <text
              x="38"
              y="181"
              fill="#4A5851"
              fontSize="11"
              fontFamily="IBM Plex Mono, monospace"
            >
              kg / L (Dryers)
            </text>
          </g>

          {/* Centre: Facility Load */}
          <g filter="url(#rs-en-shadow)">
            <rect
              x="304"
              y="56"
              width="170"
              height="100"
              rx="12"
              fill="url(#rs-en-hub)"
              stroke="#174B3A"
              strokeWidth="1.5"
            />
            <rect
              x="310"
              y="62"
              width="158"
              height="88"
              rx="8"
              stroke="#FFFFFF"
              strokeOpacity="0.14"
              strokeWidth="1"
            />
            <text
              x="318"
              y="81"
              fill="#C6D65A"
              fontSize="10.5"
              fontWeight="600"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              Facility energy mix
            </text>
            <text
              x="318"
              y="101"
              fill="#FFFFFF"
              fontSize="13"
              fontWeight="600"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              Processing &amp; storage
            </text>
            <text
              x="318"
              y="120"
              fill="#E9EFE8"
              fontSize="11"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              Carrier units kept distinct
            </text>
            <text
              x="318"
              y="139"
              fill="#C6D65A"
              fontSize="11"
              fontFamily="IBM Plex Mono, monospace"
            >
              {typeof recordCount === 'number' && recordCount > 0
                ? `${recordCount} energy ${recordCount === 1 ? 'record' : 'records'}`
                : isIllustrative
                  ? '7 demo energy records'
                  : 'Waiting for bills'}
            </text>
          </g>

          {/* Outcome: Energy Intensity */}
          <g
            role="button"
            tabIndex={0}
            className="cursor-pointer outline-none"
            onClick={() => setActiveNode('intensity')}
            onMouseEnter={() => setActiveNode('intensity')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActiveNode('intensity');
              }
            }}
          >
            <rect
              x="552"
              y="64"
              width="184"
              height="84"
              rx="10"
              fill="#FFFFFF"
              stroke={activeNode === 'intensity' ? '#174B3A' : '#347C65'}
              strokeWidth={activeNode === 'intensity' ? 2.2 : 1.4}
              filter="url(#rs-en-shadow)"
            />
            <text
              x="566"
              y="87"
              fill="#347C65"
              fontSize="10.5"
              fontWeight="600"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              Unit intensity
            </text>
            <text
              x="566"
              y="108"
              fill="#202B27"
              fontSize="13"
              fontWeight="600"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              Energy per tonne
            </text>
            <text
              x="566"
              y="129"
              fill="#174B3A"
              fontSize="11"
              fontFamily="IBM Plex Mono, monospace"
            >
              {intensityDisplay
                ? intensityDisplay
                : isIllustrative
                  ? '318 kWh/t (Demo)'
                  : '-- kWh/t · -- NGN/t'}
            </text>
          </g>
        </svg>
      </div>

      <div className="space-y-3 rounded-xl border border-[#DDE3DD] bg-white px-4 py-3.5">
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Select energy carrier node">
          {ENERGY_NODES.map((node) => {
            const active = node.id === activeNode;
            return (
              <button
                key={node.id}
                type="button"
                onClick={() => setActiveNode(node.id)}
                aria-pressed={active}
                className={`min-h-[32px] rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#174B3A] text-white'
                    : 'border border-[#DDE3DD] bg-[#F7F6F0] text-[#4A5851] hover:border-[#347C65] hover:text-[#174B3A]'
                }`}
              >
                {node.shortLabel}
              </button>
            );
          })}
        </div>
        <div className="border-t border-[#E9EFE8] pt-2.5">
          <p className="text-xs font-semibold text-[#174B3A]">{current.title}</p>
          <p className="mt-1 text-xs leading-relaxed text-[#4A5851]">{current.detail}</p>
        </div>
      </div>

      <figcaption className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#4A5851]">
        <span>
          Multi-source energy accounting linking grid tariffs, self-generation,
          and thermal fuel to unit output.
        </span>
        <span className="font-[family-name:var(--font-mono)] text-xs">
          {isIllustrative ? 'Illustrative sample carriers' : 'Values awaiting utility records'}
        </span>
      </figcaption>
    </figure>
  );
}
