import { motion, useReducedMotion } from 'motion/react';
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
    shortLabel: '1. Baseline',
    title: '1. Verified Operational Baseline',
    detail:
      'Every upgrade case starts from documented storage spoilage, line waste, or diesel spend—never hypothetical industry averages.',
  },
  {
    id: 'upgrade',
    shortLabel: '2. Capital Scope',
    title: '2. Equipment Upgrade Scope',
    detail:
      'Vendor quotes, civil works, and commissioning CapEx define the exact investment required for cold storage, mechanical drying, or solar-hybrid power.',
  },
  {
    id: 'impact',
    shortLabel: '3. Modeled Savings',
    title: '3. Modeled Operating Savings & Sensitivity',
    detail:
      'Backend appraisal models both a base case and a conservative downside (-25% savings) to test resilience against harvest seasonality.',
  },
  {
    id: 'financing',
    shortLabel: '4. Financing Fit',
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
  const shouldReduceMotion = useReducedMotion();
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
              <stop offset="100%" stopColor="#EFF3EE" />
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

          {!shouldReduceMotion ? (
            <motion.path
              d="M 184 94 H 588"
              stroke="#174B3A"
              strokeWidth="1.5"
              strokeDasharray="5 18"
              strokeLinecap="round"
              animate={{ strokeDashoffset: [0, -23] }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'linear' }}
              opacity={0.25}
            />
          ) : null}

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
              strokeWidth={selectedStage === 'baseline' ? 2.2 : 1.4}
              filter="url(#rs-inv-shadow)"
            />
            <text
              x="34"
              y="70"
              fill="#8F3824"
              fontSize="10.5"
              fontWeight="600"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              1. Verified losses
            </text>
            <text
              x="34"
              y="90"
              fill="#202B27"
              fontSize="12.5"
              fontWeight="600"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              Avoidable losses
            </text>
            <text
              x="34"
              y="108"
              fill="#4A5851"
              fontSize="11"
              fontFamily="Plus Jakarta Sans, sans-serif"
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
              strokeWidth={selectedStage === 'upgrade' ? 2.2 : 1.5}
              filter="url(#rs-inv-shadow)"
            />
            <text
              x="224"
              y="70"
              fill="#347C65"
              fontSize="10.5"
              fontWeight="600"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              2. Equipment option
            </text>
            <text
              x="224"
              y="90"
              fill="#202B27"
              fontSize="12.5"
              fontWeight="600"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              Capital project
            </text>
            <text
              x="224"
              y="108"
              fill="#4A5851"
              fontSize="11"
              fontFamily="Plus Jakarta Sans, sans-serif"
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
              strokeWidth={selectedStage === 'impact' ? 2.2 : 1.5}
              filter="url(#rs-inv-shadow)"
            />
            <text
              x="412"
              y="70"
              fill="#174B3A"
              fontSize="10.5"
              fontWeight="600"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              3. Expected savings
            </text>
            <text
              x="412"
              y="90"
              fill="#202B27"
              fontSize="12.5"
              fontWeight="600"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              Modeled savings
            </text>
            <text
              x="412"
              y="108"
              fill="#4A5851"
              fontSize="11"
              fontFamily="Plus Jakarta Sans, sans-serif"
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
              strokeWidth={selectedStage === 'financing' ? 2.2 : 1.4}
              filter="url(#rs-inv-shadow)"
            />
            <text
              x="600"
              y="70"
              fill="#6E4B0A"
              fontSize="10.5"
              fontWeight="600"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              4. Repayment fit
            </text>
            <text
              x="600"
              y="90"
              fill="#202B27"
              fontSize="12.5"
              fontWeight="600"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              Repayment context
            </text>
            <text
              x="600"
              y="108"
              fill="#4A5851"
              fontSize="11"
              fontFamily="Plus Jakarta Sans, sans-serif"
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

      <div className="space-y-3 rounded-xl border border-[#DDE3DD] bg-white px-4 py-3.5">
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Select appraisal stage">
          {IMPACT_STAGES.map((stage) => {
            const isActive = stage.id === selectedStage;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setSelectedStage(stage.id)}
                aria-pressed={isActive}
                className={`min-h-[32px] rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-[#174B3A] text-white'
                    : 'border border-[#DDE3DD] bg-[#F7F6F0] text-[#4A5851] hover:border-[#347C65] hover:text-[#174B3A]'
                }`}
              >
                {stage.shortLabel}
              </button>
            );
          })}
        </div>
        <div className="border-t border-[#E9EFE8] pt-2.5">
          <p className="text-xs font-semibold text-[#174B3A]">{active.title}</p>
          <p className="mt-1 text-xs leading-relaxed text-[#4A5851]">{active.detail}</p>
        </div>
      </div>

      <figcaption className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#4A5851]">
        <span>
          Investment-to-impact pathway: potential savings are modeled on explicit
          operating assumptions and are never guaranteed.
        </span>
        <span className="font-[family-name:var(--font-mono)] text-xs">
          Not a credit score
        </span>
      </figcaption>
    </figure>
  );
}
