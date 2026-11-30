import { useState } from 'react';
import type { ResourceFlowModel } from '../../types/dashboard';

interface MaterialFlowDiagramProps {
  flow?: ResourceFlowModel;
}

const STREAM_ORDER = [
  'defined_input',
  'added_inputs',
  'saleable_output',
  'unavoidable_byproducts',
  'avoidable_waste',
  'production_spoilage',
  'inventory_spoilage',
  'unexplained_difference',
] as const;

export function MaterialFlowDiagram({ flow }: MaterialFlowDiagramProps) {
  const [selectedId, setSelectedId] = useState<string>('saleable_output');

  const getCat = (id: string) => flow?.categories.find((c) => c.id === id);

  const definedInput = getCat('defined_input');
  const addedInputs = getCat('added_inputs');
  const saleableOutput = getCat('saleable_output');
  const byproducts = getCat('unavoidable_byproducts');
  const avoidableWaste = getCat('avoidable_waste');
  const prodSpoilage = getCat('production_spoilage');
  const invSpoilage = getCat('inventory_spoilage');
  const unexplained = getCat('unexplained_difference');

  const isIllustrative = Boolean(flow?.isIllustrative);
  const selectedCategory = getCat(selectedId) ?? saleableOutput ?? definedInput;

  const isSelected = (id: string) => selectedId === id;

  return (
    <figure className="w-full space-y-3">
      <div className="w-full overflow-x-auto rounded-2xl border border-[#DDE3DD] bg-[#F7F6F0] p-2 sm:p-3">
        <svg
          viewBox="0 0 840 356"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-auto min-w-[680px] w-full"
          role="img"
          aria-label="Material flow diagram showing how raw materials and added water or ingredients split into finished goods, normal by-products, avoidable processing waste, production spoilage, storage spoilage, and materials unaccounted for"
        >
          <defs>
            <linearGradient id="rs-mf-canvas" x1="0" y1="0" x2="840" y2="356" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FAF9F5" />
              <stop offset="100%" stopColor="#F2F4EE" />
            </linearGradient>
            <linearGradient id="rs-mf-hub" x1="314" y1="116" x2="484" y2="228" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#174B3A" />
              <stop offset="100%" stopColor="#266450" />
            </linearGradient>
            <linearGradient id="rs-mf-flow-forest" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#174B3A" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#347C65" stopOpacity="0.34" />
            </linearGradient>
            <linearGradient id="rs-mf-flow-terra" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#C96C55" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#C96C55" stopOpacity="0.44" />
            </linearGradient>
            <filter id="rs-mf-shadow" x="-10%" y="-10%" width="120%" height="130%">
              <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#174B3A" floodOpacity="0.08" />
            </filter>
          </defs>

          <rect
            x="1"
            y="1"
            width="838"
            height="354"
            rx="12"
            fill="url(#rs-mf-canvas)"
            stroke="#DDE3DD"
          />

          {/* Flow ribbon paths (Left inputs -> Processing & Storage Hub) */}
          <path
            d="M 206 112 C 254 112, 268 154, 314 154"
            stroke="url(#rs-mf-flow-forest)"
            strokeWidth={isSelected('defined_input') ? 28 : 24}
            strokeLinecap="round"
          />
          <path
            d="M 206 218 C 254 218, 268 184, 314 184"
            stroke="#347C65"
            strokeWidth={isSelected('added_inputs') ? 14 : 11}
            strokeOpacity={isSelected('added_inputs') ? 0.42 : 0.24}
            strokeLinecap="round"
          />

          {/* Flow ribbon paths (Hub -> 6 right-hand destinations) */}
          <path
            d="M 484 142 C 534 142, 540 42, 588 42"
            stroke="#174B3A"
            strokeWidth={isSelected('saleable_output') ? 20 : 17}
            strokeOpacity={isSelected('saleable_output') ? 0.42 : 0.25}
            strokeLinecap="round"
          />
          <path
            d="M 484 156 C 534 156, 540 94, 588 94"
            stroke="#347C65"
            strokeWidth={isSelected('unavoidable_byproducts') ? 13 : 10}
            strokeOpacity={isSelected('unavoidable_byproducts') ? 0.42 : 0.26}
            strokeLinecap="round"
          />
          <path
            d="M 484 170 C 534 170, 540 148, 588 148"
            stroke="url(#rs-mf-flow-terra)"
            strokeWidth={isSelected('avoidable_waste') ? 9 : 7}
            strokeLinecap="round"
          />
          <path
            d="M 484 182 C 534 182, 540 202, 588 202"
            stroke="url(#rs-mf-flow-terra)"
            strokeWidth={isSelected('production_spoilage') ? 7 : 5}
            strokeLinecap="round"
          />
          <path
            d="M 484 194 C 534 194, 540 256, 588 256"
            stroke="url(#rs-mf-flow-terra)"
            strokeWidth={isSelected('inventory_spoilage') ? 8 : 6}
            strokeLinecap="round"
          />
          <path
            d="M 484 206 C 534 206, 540 310, 588 310"
            stroke="#D9A441"
            strokeWidth={isSelected('unexplained_difference') ? 5 : 4}
            strokeDasharray="5 4"
            strokeLinecap="round"
          />

          {/* LEFT COLUMN: Inputs */}
          <g
            role="button"
            tabIndex={0}
            className="cursor-pointer outline-none"
            onClick={() => setSelectedId('defined_input')}
            onMouseEnter={() => setSelectedId('defined_input')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelectedId('defined_input');
              }
            }}
          >
            <rect
              x="22"
              y="76"
              width="184"
              height="72"
              rx="10"
              fill="#FFFFFF"
              stroke={isSelected('defined_input') ? '#174B3A' : '#B9C8BE'}
              strokeWidth={isSelected('defined_input') ? 2 : 1.4}
              filter="url(#rs-mf-shadow)"
            />
            <text
              x="36"
              y="97"
              fill="#347C65"
              fontSize="10"
              fontWeight="700"
              fontFamily="Manrope, sans-serif"
            >
              MAIN INPUT
            </text>
            <text
              x="36"
              y="116"
              fill="#202B27"
              fontSize="12"
              fontWeight="600"
              fontFamily="Manrope, sans-serif"
            >
              Main raw materials in
            </text>
            <text
              x="36"
              y="135"
              fill="#65736C"
              fontSize="11"
              fontFamily="IBM Plex Mono, monospace"
            >
              {definedInput?.quantityDisplay ?? '-- kg'} ·{' '}
              {definedInput?.shareDisplay ?? '-- %'}
            </text>
          </g>

          <g
            role="button"
            tabIndex={0}
            className="cursor-pointer outline-none"
            onClick={() => setSelectedId('added_inputs')}
            onMouseEnter={() => setSelectedId('added_inputs')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                setSelectedId('added_inputs');
              }
            }}
          >
            <rect
              x="22"
              y="182"
              width="184"
              height="72"
              rx="10"
              fill="#FFFFFF"
              stroke={isSelected('added_inputs') ? '#174B3A' : '#B9C8BE'}
              strokeWidth={isSelected('added_inputs') ? 2 : 1.3}
              filter="url(#rs-mf-shadow)"
            />
            <text
              x="36"
              y="203"
              fill="#347C65"
              fontSize="10"
              fontWeight="700"
              fontFamily="Manrope, sans-serif"
            >
              ADDED IN-PROCESS
            </text>
            <text
              x="36"
              y="222"
              fill="#202B27"
              fontSize="12"
              fontWeight="600"
              fontFamily="Manrope, sans-serif"
            >
              Water &amp; extra ingredients
            </text>
            <text
              x="36"
              y="241"
              fill="#65736C"
              fontSize="11"
              fontFamily="IBM Plex Mono, monospace"
            >
              {addedInputs?.quantityDisplay ?? '-- kg'} ·{' '}
              {addedInputs?.shareDisplay ?? '-- %'}
            </text>
          </g>

          {/* CENTRE HUB: Production & Storage Operations */}
          <g filter="url(#rs-mf-shadow)">
            <rect
              x="314"
              y="114"
              width="170"
              height="116"
              rx="12"
              fill="url(#rs-mf-hub)"
              stroke="#174B3A"
              strokeWidth="1.5"
            />
            <text
              x="328"
              y="140"
              fill="#C6D65A"
              fontSize="10"
              fontWeight="700"
              fontFamily="Manrope, sans-serif"
            >
              PROCESSING &amp; STORAGE
            </text>
            <text
              x="328"
              y="162"
              fill="#FFFFFF"
              fontSize="13"
              fontWeight="700"
              fontFamily="Manrope, sans-serif"
            >
              Material Balance
            </text>
            <text
              x="328"
              y="182"
              fill="#E9EFE8"
              fontSize="11"
              fontFamily="Manrope, sans-serif"
            >
              Receiving, holding &amp; lines
            </text>
            <text
              x="328"
              y="208"
              fill="#C6D65A"
              fontSize="11"
              fontFamily="IBM Plex Mono, monospace"
            >
              {isIllustrative ? 'Illustrative sample' : 'Waiting for logs'}
            </text>
          </g>

          {/* RIGHT COLUMN: 6 Distinct Output / Loss / Unexplained Destinations */}
          {[
            {
              id: 'saleable_output',
              y: 18,
              label: 'Finished goods ready to sell',
              cat: saleableOutput,
              fill: '#FFFFFF',
              stroke: '#174B3A',
              accent: '#174B3A',
              titleColor: '#202B27',
              valColor: '#174B3A',
              dashed: false,
            },
            {
              id: 'unavoidable_byproducts',
              y: 72,
              label: 'Normal by-products (peels, bran)',
              cat: byproducts,
              fill: '#FFFFFF',
              stroke: '#347C65',
              accent: '#347C65',
              titleColor: '#202B27',
              valColor: '#347C65',
              dashed: false,
            },
            {
              id: 'avoidable_waste',
              y: 126,
              label: 'Avoidable waste in processing',
              cat: avoidableWaste,
              fill: '#FBF0ED',
              stroke: '#C96C55',
              accent: '#C96C55',
              titleColor: '#8F3824',
              valColor: '#8F3824',
              dashed: false,
            },
            {
              id: 'production_spoilage',
              y: 180,
              label: 'Goods spoiled in processing',
              cat: prodSpoilage,
              fill: '#FBF0ED',
              stroke: '#C96C55',
              accent: '#C96C55',
              titleColor: '#8F3824',
              valColor: '#8F3824',
              dashed: false,
            },
            {
              id: 'inventory_spoilage',
              y: 234,
              label: 'Stock spoiled in storage',
              cat: invSpoilage,
              fill: '#FBF0ED',
              stroke: '#C96C55',
              accent: '#C96C55',
              titleColor: '#8F3824',
              valColor: '#8F3824',
              dashed: false,
            },
            {
              id: 'unexplained_difference',
              y: 288,
              label: 'Materials not yet accounted for',
              cat: unexplained,
              fill: '#FDF7EA',
              stroke: '#D9A441',
              accent: '#D9A441',
              titleColor: '#6E4B0A',
              valColor: '#6E4B0A',
              dashed: true,
            },
          ].map((node) => {
            const active = isSelected(node.id);
            return (
              <g
                key={node.id}
                role="button"
                tabIndex={0}
                className="cursor-pointer outline-none"
                onClick={() => setSelectedId(node.id)}
                onMouseEnter={() => setSelectedId(node.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedId(node.id);
                  }
                }}
              >
                <rect
                  x="588"
                  y={node.y}
                  width="230"
                  height="46"
                  rx="9"
                  fill={node.fill}
                  stroke={active ? '#174B3A' : node.stroke}
                  strokeDasharray={node.dashed ? '4 3' : undefined}
                  strokeWidth={active ? 2 : 1.3}
                  filter="url(#rs-mf-shadow)"
                />
                <circle cx="602" cy={node.y + 23} r="3.5" fill={node.accent} />
                <text
                  x="614"
                  y={node.y + 19}
                  fill={node.titleColor}
                  fontSize="11.5"
                  fontWeight="600"
                  fontFamily="Manrope, sans-serif"
                >
                  {node.label}
                </text>
                <text
                  x="614"
                  y={node.y + 36}
                  fill={node.valColor}
                  fontSize="11"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {node.cat?.quantityDisplay ?? '-- kg'} ·{' '}
                  {node.cat?.shareDisplay ?? '-- %'}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Interactive stream detail bar (Level 2 explanation) */}
      <div className="flex flex-col gap-2 rounded-xl border border-[#DDE3DD] bg-white px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-[#174B3A]">
            {selectedCategory?.label ?? 'Material stream'}
            <span className="ml-2 font-[family-name:var(--font-mono)] font-normal text-[#65736C] tabular-nums">
              {selectedCategory?.quantityDisplay ?? '-- kg'} ({selectedCategory?.shareDisplay ?? '-- %'})
            </span>
          </p>
          <p className="mt-0.5 text-xs text-[#65736C]">
            {selectedCategory?.note ??
              'Click or hover any node above to inspect how inputs and losses are categorised.'}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-1.5 shrink-0">
          {STREAM_ORDER.slice(0, 4).map((id) => {
            const cat = getCat(id);
            return (
              <button
                key={id}
                type="button"
                onClick={() => setSelectedId(id)}
                className={`rounded-lg px-2 py-1 text-[11px] font-medium transition-colors whitespace-nowrap ${
                  isSelected(id)
                    ? 'bg-[#174B3A] text-white'
                    : 'bg-[#F7F6F0] text-[#65736C] hover:text-[#174B3A]'
                }`}
              >
                {cat?.label.split(' ')[0] ?? id}
              </button>
            );
          })}
        </div>
      </div>

      <figcaption className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#65736C]">
        <span>
          {isIllustrative
            ? 'Example material flow showing how inputs split into finished goods, by-products, losses, and unaccounted differences.'
            : 'Material flow structure ready for your intake, output, and spoilage weights.'}
        </span>
        <span className="font-[family-name:var(--font-mono)] text-[11px]">
          {isIllustrative ? 'Example figures' : 'Layout only · Waiting for records'}
        </span>
      </figcaption>
    </figure>
  );
}
