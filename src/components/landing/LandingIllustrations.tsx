export function OperationalPathwayVisual({ activeStep }: { activeStep: number }) {
  return (
    <svg
      viewBox="0 0 680 184"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-auto w-full"
      role="img"
      aria-label="Four-stage transformation from daily operating records to operational clarity, improvement estimates, and transparent evidence"
    >
      <rect
        x="1"
        y="1"
        width="678"
        height="182"
        rx="12"
        fill="#FFFFFF"
        stroke="#DDE3DD"
      />

      {/* Connecting spine */}
      <line x1="88" y1="68" x2="592" y2="68" stroke="#DDE3DD" strokeWidth="2" />
      <line
        x1="88"
        y1="68"
        x2={88 + activeStep * 168}
        y2="68"
        stroke="#174B3A"
        strokeWidth="2.5"
      />

      {[
        { x: 24, label: '01', title: 'Operating records', sub: 'Intake, stock & power' },
        { x: 192, label: '02', title: 'Resource picture', sub: 'Yield, waste & spoilage' },
        { x: 360, label: '03', title: 'Cost & savings', sub: 'Practical upgrade value' },
        { x: 528, label: '04', title: 'Decision evidence', sub: 'Disclosed & transparent' },
      ].map((node, index) => {
        const isCurrent = index === activeStep;
        const isReached = index <= activeStep;

        return (
          <g key={node.label}>
            <rect
              x={node.x}
              y="28"
              width="128"
              height="124"
              rx="10"
              fill={isCurrent ? '#E9EFE8' : '#F7F6F0'}
              stroke={isCurrent ? '#174B3A' : isReached ? '#347C65' : '#DDE3DD'}
              strokeWidth={isCurrent ? '1.6' : '1'}
            />
            <circle
              cx={node.x + 64}
              cy="68"
              r="14"
              fill={isReached ? '#174B3A' : '#FFFFFF'}
              stroke={isReached ? '#174B3A' : '#DDE3DD'}
              strokeWidth="1.5"
            />
            <text
              x={node.x + 64}
              y="72"
              textAnchor="middle"
              fill={isReached ? '#FFFFFF' : '#65736C'}
              fontSize="10.5"
              fontWeight="700"
              fontFamily="IBM Plex Mono, monospace"
            >
              {node.label}
            </text>
            <text
              x={node.x + 64}
              y="108"
              textAnchor="middle"
              fill="#202B27"
              fontSize="11"
              fontWeight="700"
              fontFamily="Manrope, sans-serif"
            >
              {node.title}
            </text>
            <text
              x={node.x + 64}
              y="128"
              textAnchor="middle"
              fill="#65736C"
              fontSize="9.5"
              fontFamily="Manrope, sans-serif"
            >
              {node.sub}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function InvestmentBalanceVisual() {
  return (
    <div className="rounded-xl border border-[#DDE3DD] bg-white p-6 sm:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#DDE3DD] pb-4">
        <div>
          <p className="text-xs font-semibold text-[#347C65]">
            How upgrade decisions are weighed
          </p>
          <h3 className="mt-1 text-base font-semibold text-[#202B27]">
            Testing whether savings realistically support an investment
          </h3>
        </div>
        <span className="font-[family-name:var(--font-mono)] text-xs text-[#65736C]">
          Plain-language decision view
        </span>
      </div>

      <div className="mt-6 space-y-5">
        <div>
          <div className="flex items-baseline justify-between text-xs">
            <span className="font-semibold text-[#202B27]">
              1. Current avoidable operating expenses
            </span>
            <span className="font-[family-name:var(--font-mono)] text-[#8F3824]">
              Spoilage + backup fuel + waste
            </span>
          </div>
          <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-[#F7F6F0]">
            <div className="h-full w-[78%] rounded-full bg-[#C96C55]" />
          </div>
        </div>

        <div>
          <div className="flex items-baseline justify-between text-xs">
            <span className="font-semibold text-[#202B27]">
              2. Estimated annual savings after new running costs
            </span>
            <span className="font-[family-name:var(--font-mono)] text-[#174B3A]">
              Normal season vs. slower season
            </span>
          </div>
          <div className="mt-2 grid grid-cols-12 gap-1.5">
            <div className="col-span-7 h-3 rounded-full bg-[#174B3A]" />
            <div className="col-span-3 h-3 rounded-full bg-[#C6D65A]" />
            <div className="col-span-2 h-3 rounded-full bg-[#E9EFE8]" />
          </div>
          <p className="mt-1.5 text-[11px] text-[#65736C]">
            Dark green: conservative slower-season expectation · Citrus: typical baseline upside
          </p>
        </div>

        <div>
          <div className="flex items-baseline justify-between text-xs">
            <span className="font-semibold text-[#202B27]">
              3. Proposed loan repayment schedule
            </span>
            <span className="font-[family-name:var(--font-mono)] text-[#6E4B0A]">
              Compared against estimated project savings
            </span>
          </div>
          <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-[#F7F6F0]">
            <div className="h-full w-[54%] rounded-full bg-[#D9A441]" />
          </div>
        </div>
      </div>

      <p className="mt-6 border-t border-[#DDE3DD] pt-4 text-xs leading-relaxed text-[#65736C]">
        All projections state their underlying operating assumptions openly.
        They support your internal planning and lender conversations—they do
        not guarantee savings or approve credit.
      </p>
    </div>
  );
}

export function EvidenceBriefPreview() {
  return (
    <div className="flex h-full flex-col justify-between rounded-xl border border-[#DDE3DD] bg-[#F7F6F0] p-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-[#DDE3DD] pb-3">
          <div>
            <p className="font-[family-name:var(--font-mono)] text-[11px] text-[#347C65]">
              EXPORTABLE SUMMARY BRIEF
            </p>
            <p className="mt-0.5 text-sm font-semibold text-[#202B27]">
              Operational &amp; Investment Evidence Pack
            </p>
          </div>
          <span className="font-[family-name:var(--font-mono)] text-[11px] text-[#65736C]">
            Source-tagged
          </span>
        </div>

        <div className="space-y-2.5">
          <div className="flex items-center justify-between rounded-lg border border-[#DDE3DD] bg-white px-3.5 py-2.5 text-xs">
            <span className="font-medium text-[#202B27]">
              1. Raw weight &amp; production receipts
            </span>
            <span className="font-[family-name:var(--font-mono)] text-[#174B3A]">
              Documented
            </span>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-[#DDE3DD] bg-white px-3.5 py-2.5 text-xs">
            <span className="font-medium text-[#202B27]">
              2. Storage count &amp; spoilage logs
            </span>
            <span className="font-[family-name:var(--font-mono)] text-[#347C65]">
              Team logbook
            </span>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-[#DDE3DD] bg-white px-3.5 py-2.5 text-xs">
            <span className="font-medium text-[#202B27]">
              3. Partial generator hours
            </span>
            <span className="font-[family-name:var(--font-mono)] text-[#6E4B0A]">
              Estimated gap
            </span>
          </div>
        </div>
      </div>

      <p className="mt-4 border-t border-[#DDE3DD] pt-3 text-[11px] leading-relaxed text-[#65736C]">
        Missing weeks and assumptions remain explicitly stated alongside every
        summary figure.
      </p>
    </div>
  );
}
