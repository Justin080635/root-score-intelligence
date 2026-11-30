import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';

interface SpoilagePathwayDiagramProps {
  isIllustrative?: boolean;
  lotCount?: number;
  spoilageCount?: number;
  spoilageQuantityDisplay?: string;
}

const STEPS = [
  {
    id: 'receipt',
    shortLabel: '1. Receipt',
    title: 'Warehouse Receipt',
    summary:
      'Every commodity lot enters with intake weight, supplier reference, and receipt date so batch ageing is tracked from arrival.',
  },
  {
    id: 'storage',
    shortLabel: '2. Storage Hold',
    title: 'Storage Exposure',
    summary:
      'Ambient yards vs cold rooms separate temperature-sensitive hold duration, humidity risk, and handling transfers.',
  },
  {
    id: 'issued',
    shortLabel: '3. Issued to Line',
    title: 'Issued to Line',
    summary:
      'Usable raw material transferred to production batches feeds your verified Processing Material Balance.',
  },
  {
    id: 'spoilage',
    shortLabel: '4. Spoilage Write-Off',
    title: 'Spoilage Write-Off',
    summary:
      'Damaged, mouldy, or expired stock is logged separately from line waste so cold-room upgrades reflect true storage losses.',
  },
] as const;

export function SpoilagePathwayDiagram({
  isIllustrative = false,
  lotCount,
  spoilageCount,
  spoilageQuantityDisplay,
}: SpoilagePathwayDiagramProps) {
  const [activeStep, setActiveStep] = useState<(typeof STEPS)[number]['id']>('storage');
  const shouldReduceMotion = useReducedMotion();
  const currentStep = STEPS.find((s) => s.id === activeStep) ?? STEPS[1];

  return (
    <figure className="w-full space-y-3">
      <div className="w-full overflow-x-auto rounded-2xl border border-[#DDE3DD] bg-[#F7F6F0] p-2 sm:p-3">
        <svg
          viewBox="0 0 760 206"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-auto min-w-[580px] w-full"
          role="img"
          aria-label="Storage and spoilage pathway diagram showing commodity receipt, storage holding exposure, usable dispatch to production, and spoilage write-offs"
        >
          <defs>
            <linearGradient id="rs-sp-canvas" x1="0" y1="0" x2="760" y2="206" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FAF9F5" />
              <stop offset="100%" stopColor="#EFF3EE" />
            </linearGradient>
            <linearGradient id="rs-sp-hold" x1="270" y1="54" x2="464" y2="146" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E9EFE8" />
              <stop offset="100%" stopColor="#DDE8DF" />
            </linearGradient>
            <filter id="rs-sp-shadow" x="-10%" y="-10%" width="120%" height="130%">
              <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#174B3A" floodOpacity="0.08" />
            </filter>
          </defs>

          <rect
            x="1"
            y="1"
            width="758"
            height="204"
            rx="12"
            fill="url(#rs-sp-canvas)"
            stroke="#DDE3DD"
          />

          {/* Connecting curves */}
          <path
            d="M 192 100 H 270"
            stroke="#174B3A"
            strokeWidth="3.5"
            strokeOpacity="0.35"
            strokeLinecap="round"
          />
          <path
            d="M 464 82 C 510 82, 515 58, 562 58"
            stroke="#347C65"
            strokeWidth={activeStep === 'issued' ? 12 : 9}
            strokeOpacity={activeStep === 'issued' ? 0.44 : 0.28}
            strokeLinecap="round"
          />
          <path
            d="M 464 118 C 510 118, 515 144, 562 144"
            stroke="#C96C55"
            strokeWidth={activeStep === 'spoilage' ? 10 : 8}
            strokeOpacity={activeStep === 'spoilage' ? 0.46 : 0.32}
            strokeLinecap="round"
          />

          {!shouldReduceMotion ? (
            <motion.path
              d="M 464 82 C 510 82, 515 58, 562 58"
              stroke="#174B3A"
              strokeWidth="2"
              strokeDasharray="6 14"
              strokeLinecap="round"
              animate={{ strokeDashoffset: [0, -20] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              opacity={0.45}
            />
          ) : null}

          {/* Step 1: Receipt */}
          <g
            role="button"
            tabIndex={0}
            className="cursor-pointer outline-none"
            onClick={() => setActiveStep('receipt')}
            onMouseEnter={() => setActiveStep('receipt')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActiveStep('receipt');
              }
            }}
          >
            <rect
              x="24"
              y="62"
              width="168"
              height="76"
              rx="10"
              fill="#FFFFFF"
              stroke={activeStep === 'receipt' ? '#174B3A' : '#B9C8BE'}
              strokeWidth={activeStep === 'receipt' ? 2.2 : 1.4}
              filter="url(#rs-sp-shadow)"
            />
            <text
              x="38"
              y="84"
              fill="#347C65"
              fontSize="10.5"
              fontWeight="600"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              Warehouse receipt
            </text>
            <text
              x="38"
              y="104"
              fill="#202B27"
              fontSize="12.5"
              fontWeight="600"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              Raw commodity lot
            </text>
            <text
              x="38"
              y="123"
              fill="#4A5851"
              fontSize="11"
              fontFamily="IBM Plex Mono, monospace"
            >
              {typeof lotCount === 'number' && lotCount > 0
                ? `${lotCount} active ${lotCount === 1 ? 'lot' : 'lots'}`
                : isIllustrative
                  ? '6 sample stock lots'
                  : '-- kg · Intake date'}
            </text>
          </g>

          {/* Step 2: Storage Holding */}
          <g
            role="button"
            tabIndex={0}
            className="cursor-pointer outline-none"
            onClick={() => setActiveStep('storage')}
            onMouseEnter={() => setActiveStep('storage')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActiveStep('storage');
              }
            }}
          >
            <rect
              x="270"
              y="54"
              width="194"
              height="92"
              rx="10"
              fill="url(#rs-sp-hold)"
              stroke={activeStep === 'storage' ? '#174B3A' : '#347C65'}
              strokeWidth={activeStep === 'storage' ? 2.2 : 1.4}
              filter="url(#rs-sp-shadow)"
            />
            <text
              x="284"
              y="78"
              fill="#347C65"
              fontSize="10.5"
              fontWeight="600"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              Storage hold
            </text>
            <text
              x="284"
              y="98"
              fill="#202B27"
              fontSize="12.5"
              fontWeight="600"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              Ambient / cold hold
            </text>
            <text
              x="284"
              y="116"
              fill="#4A5851"
              fontSize="11"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              Humidity, pest &amp; ageing window
            </text>
            <text
              x="284"
              y="134"
              fill="#6E4B0A"
              fontSize="11"
              fontFamily="IBM Plex Mono, monospace"
            >
              {isIllustrative ? 'Avg hold: >72h ambient' : 'Avg hold: -- days'}
            </text>
          </g>

          {/* Output A: Issued to Processing */}
          <g
            role="button"
            tabIndex={0}
            className="cursor-pointer outline-none"
            onClick={() => setActiveStep('issued')}
            onMouseEnter={() => setActiveStep('issued')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActiveStep('issued');
              }
            }}
          >
            <rect
              x="562"
              y="32"
              width="174"
              height="54"
              rx="10"
              fill="#FFFFFF"
              stroke={activeStep === 'issued' ? '#174B3A' : '#347C65'}
              strokeWidth={activeStep === 'issued' ? 2.2 : 1.4}
              filter="url(#rs-sp-shadow)"
            />
            <text
              x="576"
              y="55"
              fill="#174B3A"
              fontSize="12"
              fontWeight="600"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              Issued to line
            </text>
            <text
              x="576"
              y="73"
              fill="#4A5851"
              fontSize="11"
              fontFamily="IBM Plex Mono, monospace"
            >
              {isIllustrative ? 'Usable transfer log' : '-- kg · Usable stock'}
            </text>
          </g>

          {/* Output B: Spoilage Write-Off */}
          <g
            role="button"
            tabIndex={0}
            className="cursor-pointer outline-none"
            onClick={() => setActiveStep('spoilage')}
            onMouseEnter={() => setActiveStep('spoilage')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setActiveStep('spoilage');
              }
            }}
          >
            <rect
              x="562"
              y="118"
              width="174"
              height="54"
              rx="10"
              fill="#FBF0ED"
              stroke={activeStep === 'spoilage' ? '#8F3824' : '#C96C55'}
              strokeWidth={activeStep === 'spoilage' ? 2.2 : 1.4}
              filter="url(#rs-sp-shadow)"
            />
            <text
              x="576"
              y="141"
              fill="#8F3824"
              fontSize="12"
              fontWeight="600"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              Spoilage write-off
            </text>
            <text
              x="576"
              y="159"
              fill="#8F3824"
              fontSize="11"
              fontFamily="IBM Plex Mono, monospace"
            >
              {spoilageQuantityDisplay
                ? spoilageQuantityDisplay
                : typeof spoilageCount === 'number' && spoilageCount > 0
                  ? `${spoilageCount} spoilage ${spoilageCount === 1 ? 'record' : 'records'}`
                  : isIllustrative
                    ? '2,040 kg · 4.8% (Demo)'
                    : '-- % · -- NGN lost'}
            </text>
          </g>
        </svg>
      </div>

      <div className="space-y-3 rounded-xl border border-[#DDE3DD] bg-white px-4 py-3.5">
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Select storage pathway stage">
          {STEPS.map((step) => {
            const active = step.id === activeStep;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setActiveStep(step.id)}
                aria-pressed={active}
                className={`min-h-[32px] rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#174B3A] text-white'
                    : 'border border-[#DDE3DD] bg-[#F7F6F0] text-[#4A5851] hover:border-[#347C65] hover:text-[#174B3A]'
                }`}
              >
                {step.shortLabel}
              </button>
            );
          })}
        </div>
        <div className="border-t border-[#E9EFE8] pt-2.5">
          <p className="text-xs font-semibold text-[#174B3A]">{currentStep.title}</p>
          <p className="mt-1 text-xs leading-relaxed text-[#4A5851]">{currentStep.summary}</p>
        </div>
      </div>

      <figcaption className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#4A5851]">
        <span>
          Diagrammatic inventory holding pathway tracking usable dispatch versus
          avoidable storage spoilage.
        </span>
        <span className="font-[family-name:var(--font-mono)] text-xs">
          {isIllustrative ? 'Illustrative preview pathway' : 'Values awaiting warehouse logs'}
        </span>
      </figcaption>
    </figure>
  );
}
