import { useState } from 'react';

interface InvestmentImpactDiagramProps {
  isIllustrative?: boolean;
  capexDisplay?: string;
  savingsDisplay?: string;
  paybackDisplay?: string;
}

const IMPACT_STAGES = [
  {
    id: 'baseline',
    title: '1. Verified Operational Baseline',
    detail:
      'Every upgrade case starts from documented storage spoilage, line waste, or diesel spend—never hypothetical industry averages.',
  },
  {
    id: 'upgrade',
    title: '2. Equipment Upgrade Scope',
    detail:
      'Vendor quotes, civil works, and commissioning CapEx define the exact investment required for cold storage, mechanical drying, or solar-hybrid power.',
  },
  {
    id: 'impact',
    title: '3. Modeled Operating Savings & Sensitivity',
    detail:
      'Backend appraisal models both a base case and a conservative downside (-25% savings) to test resilience against harvest seasonality.',
  },
  {
    id: 'financing',
    title: '4. Financing Cash-Flow Context',
    detail:
      'Savings Coverage Ratio (SCR) indicates how modeled net savings compare against debt service—not a formal credit score or loan approval.',
  },
] as const;

export function InvestmentImpactDiagram({
  isIllustrative = false,
  capexDisplay,
  savingsDisplay,
  paybackDisplay,
}: InvestmentImpactDiagramProps) {
  const [selectedStage, setSelectedStage] = useState<(typeof IMPACT_STAGES)[number]['id']>('impact');
  const active = IMPACT_STAGES.find((s) => s.id === selectedStage) ?? IMPACT_STAGES[2];

  return (
    <figure className="w-full space-y-3">
      <div className="w-full overflow-x-auto rounded-2xl border border-[#DDE3DD] bg-[#F7F6F0] p-2 sm:p-3">
        <svg
          viewBox="0 0 760 194"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-auto min-w-[580px] w-full"
          role="img"
          aria-label="Investment-to-impact pathway connecting verified resource losses to capital improvement options, projected operating savings assumptions, and loan repayment context"
        >
          <defs>
            <linearGradient id="rs-inv-canvas" x1="0" y1="0" x2="760" y2="194" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FAF9F5" />
              <stop offset="100%" stopColor="#F2F4EE" />
            </linearGradient>
            <linearGradient id="rs-inv-sage" x1="400" y1="48" x2="560" y2="142" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E9EFE8" />
              <stop offset="100%" stopColor="#DDE8DF" />
            </linearGradient>
            <filter id="rs-inv-shadow" x="-10%" y="-10%" width="120%" height="130%">
              <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#174B3A" floodOpacity="0.08" />
            </filter>
          </defs>

          <rect
            x="1"
            y="1"
            width="758"
            height="192"
            rx="12"
            fill="url(#rs-inv-canvas)"
            stroke="#DDE3DD"
          />

          {/* Connectors */}
          <path
            d="M 184 94 H 212"
            stroke="#174B3A"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M 372 94 H 400"
            stroke="#347C65"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <path
            d="M 560 94 H 588"
            stroke="#D9A441"
            strokeWidth="2.5"
            strokeDasharray="4 4"
            strokeLinecap="round"
          />

          {/* Node 1 */}
          <g
            role="button"
            tabIndex={0}
            className="cursor-pointer outline-none"
            onClick={() => setSelectedStage('baseline')}
            onMouseEnter={() => setSelectedStage('baseline')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelectedStage('baseline');
              }
            }}
          >
            <rect
              x="22"
              y="48"
              width="162"
              height="94"
              rx="10"
              fill="#FBF0ED"
              stroke={selectedStage === 'baseline' ? '#8F3824' : '#C96C55'}
              strokeWidth={selectedStage === 'baseline' ? 2 : 1.4}
              filter="url(#rs-inv-shadow)"
            />
            <text
              x="34"
              y="70"
              fill="#8F3824"
              fontSize="10"
              fontWeight="700"
              fontFamily="Manrope, sans-serif"
            >
              1. VERIFIED BASELINE
            </text>
            <text
              x="34"
              y="90"
              fill="#202B27"
              fontSize="12.5"
              fontWeight="600"
              fontFamily="Manrope, sans-serif"
            >
              Avoidable Losses
            </text>
            <text
              x="34"
              y="108"
              fill="#65736C"
              fontSize="11"
              fontFamily="Manrope, sans-serif"
            >
              Diesel, spoilage &amp; waste
            </text>
            <text
              x="34"
              y="128"
              fill="#8F3824"
              fontSize="11"
              fontFamily="IBM Plex Mono, monospace"
            >
              {isIllustrative ? '2,040 kg spoilage (Demo)' : '-- NGN / yr'}
            </text>
          </g>

          {/* Node 2 */}
          <g
            role="button"
            tabIndex={0}
            className="cursor-pointer outline-none"
            onClick={() => setSelectedStage('upgrade')}
            onMouseEnter={() => setSelectedStage('upgrade')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelectedStage('upgrade');
              }
            }}
          >
            <rect
              x="212"
              y="48"
              width="160"
              height="94"
              rx="10"
              fill="#FFFFFF"
              stroke={selectedStage === 'upgrade' ? '#174B3A' : '#B9C8BE'}
              strokeWidth={selectedStage === 'upgrade' ? 2 : 1.5}
              filter="url(#rs-inv-shadow)"
            />
            <text
              x="224"
              y="70"
              fill="#174B3A"
              fontSize="10"
              fontWeight="700"
              fontFamily="Manrope, sans-serif"
            >
              2. UPGRADE OPTION
            </text>
            <text
              x="224"
              y="90"
              fill="#202B27"
              fontSize="12.5"
              fontWeight="600"
              fontFamily="Manrope, sans-serif"
            >
              Capital Project
            </text>
            <text
              x="224"
              y="108"
              fill="#65736C"
              fontSize="11"
              fontFamily="Manrope, sans-serif"
            >
              Cold room, dryer or solar
            </text>
            <text
              x="224"
              y="128"
              fill="#174B3A"
              fontSize="11"
              fontFamily="IBM Plex Mono, monospace"
            >
              {capexDisplay ?? (isIllustrative ? 'NGN 18.5M (Demo)' : 'CapEx: -- NGN')}
            </text>
          </g>

          {/* Node 3 */}
          <g
            role="button"
            tabIndex={0}
            className="cursor-pointer outline-none"
            onClick={() => setSelectedStage('impact')}
            onMouseEnter={() => setSelectedStage('impact')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelectedStage('impact');
              }
            }}
          >
            <rect
              x="400"
              y="48"
              width="160"
              height="94"
              rx="10"
              fill="url(#rs-inv-sage)"
              stroke={selectedStage === 'impact' ? '#174B3A' : '#347C65'}
              strokeWidth={selectedStage === 'impact' ? 2 : 1.5}
              filter="url(#rs-inv-shadow)"
            />
            <text
              x="412"
              y="70"
              fill="#174B3A"
              fontSize="10"
              fontWeight="700"
              fontFamily="Manrope, sans-serif"
            >
              3. EXPLORED IMPACT
            </text>
            <text
              x="412"
              y="90"
              fill="#202B27"
              fontSize="12.5"
              fontWeight="600"
              fontFamily="Manrope, sans-serif"
            >
              Modeled Savings
            </text>
            <text
              x="412"
              y="108"
              fill="#65736C"
              fontSize="11"
              fontFamily="Manrope, sans-serif"
            >
              {savingsDisplay ?? 'Sensitivity-tested range'}
            </text>
            <text
              x="412"
              y="128"
              fill="#174B3A"
              fontSize="11"
              fontFamily="IBM Plex Mono, monospace"
            >
              {paybackDisplay ?? (isIllustrative ? 'Payback: 2.9 yrs' : 'Payback: -- yrs')}
            </text>
          </g>

          {/* Node 4 */}
          <g
            role="button"
            tabIndex={0}
            className="cursor-pointer outline-none"
            onClick={() => setSelectedStage('financing')}
            onMouseEnter={() => setSelectedStage('financing')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelectedStage('financing');
              }
            }}
          >
            <rect
              x="588"
              y="48"
              width="150"
              height="94"
              rx="10"
              fill="#FFFFFF"
              stroke={selectedStage === 'financing' ? '#6E4B0A' : '#D9A441'}
              strokeDasharray="4 3"
              strokeWidth={selectedStage === 'financing' ? 2 : 1.4}
              filter="url(#rs-inv-shadow)"
            />
            <text
              x="600"
              y="70"
              fill="#6E4B0A"
              fontSize="10"
              fontWeight="700"
              fontFamily="Manrope, sans-serif"
            >
              4. FINANCING FIT
            </text>
            <text
              x="600"
              y="90"
              fill="#202B27"
              fontSize="12.5"
              fontWeight="600"
              fontFamily="Manrope, sans-serif"
            >
              Repayment Context
            </text>
            <text
              x="600"
              y="108"
              fill="#65736C"
              fontSize="11"
              fontFamily="Manrope, sans-serif"
            >
              Cash-flow alignment
            </text>
            <text
              x="600"
              y="128"
              fill="#6E4B0A"
              fontSize="11"
              fontFamily="IBM Plex Mono, monospace"
            >
              {isIllustrative ? 'SCR: 1.18x (Example)' : 'Pending inputs'}
            </text>
          </g>
        </svg>
      </div>

      <div className="rounded-xl border border-[#DDE3DD] bg-white px-4 py-3">
        <p className="text-xs font-semibold text-[#174B3A]">{active.title}</p>
        <p className="mt-0.5 text-xs text-[#65736C]">{active.detail}</p>
      </div>

      <figcaption className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#65736C]">
        <span>
          Investment-to-impact pathway: potential savings are modeled on explicit
          operating assumptions and are never guaranteed.
        </span>
        <span className="font-[family-name:var(--font-mono)] text-[11px]">
          Not a credit score
        </span>
      </figcaption>
    </figure>
  );
}
