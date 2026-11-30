export function OperationalPathwayVisual({
  activeStep,
  onSelectStep,
}: {
  activeStep: number;
  onSelectStep?: (step: number) => void;
}) {
  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox="0 0 680 184"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto min-w-[560px] w-full"
        role="img"
        aria-label="Four-stage transformation from daily operating records to operational clarity, improvement estimates, and transparent evidence"
      >
        <defs>
          <linearGradient id="landing-pathway-spine" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#174B3A" />
            <stop offset="100%" stopColor="#347C65" />
          </linearGradient>
        </defs>
        <rect
          x="1"
          y="1"
          width="678"
          height="182"
          rx="14"
          fill="#FFFFFF"
          stroke="#DDE3DD"
        />

        {/* Connecting spine */}
        <line x1="88" y1="68" x2="592" y2="68" stroke="#DDE3DD" strokeWidth="2.5" />
        <line
          x1="88"
          y1="68"
          x2={88 + activeStep * 168}
          y2="68"
          stroke="url(#landing-pathway-spine)"
          strokeWidth="3.5"
          strokeLinecap="round"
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
            <g
              key={node.label}
              role={onSelectStep ? 'button' : undefined}
              tabIndex={onSelectStep ? 0 : undefined}
              className={onSelectStep ? 'cursor-pointer outline-none' : undefined}
              onClick={onSelectStep ? () => onSelectStep(index) : undefined}
              onKeyDown={
                onSelectStep
                  ? (e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectStep(index);
                      }
                    }
                  : undefined
              }
            >
              <rect
                x={node.x}
                y="26"
                width="128"
                height="130"
                rx="12"
                fill={isCurrent ? '#E9EFE8' : '#F7F6F0'}
                stroke={isCurrent ? '#174B3A' : isReached ? '#347C65' : '#DDE3DD'}
                strokeWidth={isCurrent ? '1.8' : '1.1'}
              />
              <circle
                cx={node.x + 64}
                cy="68"
                r="15"
                fill={isReached ? '#174B3A' : '#FFFFFF'}
                stroke={isReached ? '#174B3A' : '#B9C8BE'}
                strokeWidth="1.5"
              />
              <text
                x={node.x + 64}
                y="72"
                textAnchor="middle"
                fill={isReached ? '#FFFFFF' : '#4A5851'}
                fontSize="11"
                fontWeight="700"
                fontFamily="IBM Plex Mono, monospace"
              >
                {node.label}
              </text>
              <text
                x={node.x + 64}
                y="110"
                textAnchor="middle"
                fill="#202B27"
                fontSize="12"
                fontWeight="700"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                {node.title}
              </text>
              <text
                x={node.x + 64}
                y="130"
                textAnchor="middle"
                fill="#4A5851"
                fontSize="10.5"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                {node.sub}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function InvestmentBalanceVisual() {
  return (
    <div className="rounded-[20px] border border-[#DDE3DD] bg-white p-6 shadow-xs sm:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#DDE3DD] pb-4">
        <div>
          <p className="text-[13px] font-semibold text-[#174B3A]">
            How upgrade decisions are weighed
          </p>
          <h3 className="mt-1 text-lg font-semibold text-[#202B27]">
            Testing whether savings realistically support an investment
          </h3>
        </div>
        <span className="text-xs font-medium text-[#4A5851]">
          Plain-language decision view
        </span>
      </div>

      <div className="mt-6 space-y-5">
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-2 text-[13px]">
            <span className="font-semibold text-[#202B27]">
              1. Current avoidable operating expenses
            </span>
            <span className="font-medium text-[#8F3824]">
              Spoilage, backup fuel &amp; waste
            </span>
          </div>
          <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-[#F7F6F0]">
            <div
              className="h-full w-[78%] rounded-full"
              style={{
                background: 'linear-gradient(90deg, #C96C55 0%, #DF8D77 100%)',
              }}
            />
          </div>
        </div>

        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-2 text-[13px]">
            <span className="font-semibold text-[#202B27]">
              2. Estimated annual savings after new running costs
            </span>
            <span className="font-medium text-[#174B3A]">
              Normal season vs. slower season
            </span>
          </div>
          <div className="mt-2 grid grid-cols-12 gap-1.5">
            <div
              className="col-span-7 h-3 rounded-full"
              style={{
                background: 'linear-gradient(90deg, #174B3A 0%, #347C65 100%)',
              }}
            />
            <div
              className="col-span-3 h-3 rounded-full"
              style={{
                background: 'linear-gradient(90deg, #B5CA44 0%, #D5E47A 100%)',
              }}
            />
            <div className="col-span-2 h-3 rounded-full bg-[#E9EFE8]" />
          </div>
          <p className="mt-1.5 text-[13px] text-[#4A5851]">
            Dark green: cautious slower-season view · Light green: typical normal-season upside
          </p>
        </div>

        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-2 text-[13px]">
            <span className="font-semibold text-[#202B27]">
              3. Proposed loan repayment schedule
            </span>
            <span className="font-medium text-[#6E4B0A]">
              Compared against estimated project savings
            </span>
          </div>
          <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-[#F7F6F0]">
            <div
              className="h-full w-[54%] rounded-full"
              style={{
                background: 'linear-gradient(90deg, #D9A441 0%, #EBC36F 100%)',
              }}
            />
          </div>
        </div>
      </div>

      <p className="mt-6 border-t border-[#DDE3DD] pt-4 text-[13px] leading-relaxed text-[#4A5851]">
        All projections state their underlying operating assumptions openly.
        They support your internal planning and lender conversations—they do
        not guarantee savings or approve credit.
      </p>
    </div>
  );
}

export function EvidenceBriefPreview() {
  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-[#DDE3DD] bg-[#F7F6F0] p-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-[#DDE3DD] pb-3.5">
          <div>
            <p className="text-xs font-semibold text-[#174B3A]">
              Exportable summary brief
            </p>
            <p className="mt-0.5 text-[15px] font-semibold text-[#202B27]">
              Operational &amp; investment evidence pack
            </p>
          </div>
          <span className="text-xs font-medium text-[#4A5851]">
            Source-tagged
          </span>
        </div>

        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2 rounded-xl border border-[#DDE3DD] bg-white px-4 py-3 text-[13px]">
            <span className="font-medium text-[#202B27]">
              1. Raw weight &amp; production receipts
            </span>
            <span className="font-semibold text-[#174B3A]">
              Documented
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 rounded-xl border border-[#DDE3DD] bg-white px-4 py-3 text-[13px]">
            <span className="font-medium text-[#202B27]">
              2. Storage count &amp; spoilage logs
            </span>
            <span className="font-semibold text-[#174B3A]">
              Team logbook
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 rounded-xl border border-[#DDE3DD] bg-white px-4 py-3 text-[13px]">
            <span className="font-medium text-[#202B27]">
              3. Partial generator hours
            </span>
            <span className="font-semibold text-[#6E4B0A]">
              Estimated gap
            </span>
          </div>
        </div>
      </div>

      <p className="mt-4 border-t border-[#DDE3DD] pt-3.5 text-[13px] leading-relaxed text-[#4A5851]">
        Missing weeks and assumptions remain explicitly stated alongside every
        summary figure.
      </p>
    </div>
  );
}
