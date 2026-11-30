import { useEffect, useId, useRef, useState } from 'react';
import { HelpCircle } from 'lucide-react';
import type { TerminologyEntry } from '../../terminology/dictionary';

interface InfoTooltipProps {
  label: string;
  content?: string;
  term?: TerminologyEntry;
  align?: 'left' | 'center' | 'right';
}

export function InfoTooltip({
  label,
  content,
  term,
  align = 'left',
}: InfoTooltipProps) {
  const [open, setOpen] = useState(false);
  const tooltipId = useId();
  const containerRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  const alignClass =
    align === 'right'
      ? 'right-0'
      : align === 'center'
        ? 'left-1/2 -translate-x-1/2'
        : 'left-0';

  return (
    <span ref={containerRef} className="relative inline-flex items-center">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={label}
        aria-expanded={open}
        aria-describedby={open ? tooltipId : undefined}
        className="inline-flex h-6 w-6 items-center justify-center rounded-md text-[#4A5851] transition-colors hover:bg-[#E9EFE8] hover:text-[#174B3A] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#174B3A]"
      >
        <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
      </button>

      {open ? (
        <span
          id={tooltipId}
          role="tooltip"
          className={`absolute top-full z-40 mt-2 w-72 max-w-[calc(100vw-2.5rem)] rounded-xl border border-[#C5D5CA] bg-white p-3.5 text-left text-xs font-normal leading-relaxed text-[#202B27] shadow-[0_12px_28px_rgba(23,75,58,0.14)] ${alignClass}`}
        >
          {term ? (
            <span className="block space-y-2">
              <span className="block border-b border-[#E9EFE8] pb-1.5">
                <span className="block text-[11px] font-semibold tracking-wide text-[#347C65]">
                  Technical definition
                </span>
                <span className="block text-xs font-semibold text-[#174B3A]">
                  {term.canonicalLabel}
                </span>
              </span>
              <span className="block text-xs text-[#202B27]">
                {term.technicalDetail.formalDefinition}
              </span>
              <span className="block rounded-lg bg-[#F7F6F0] px-2.5 py-1.5 font-[family-name:var(--font-mono)] text-xs text-[#202B27]">
                Basis: {term.technicalDetail.calculationBasis}
              </span>
              <span className="block text-xs text-[#4A5851]">
                Unit: <strong className="text-[#202B27]">{term.unit}</strong> ·{' '}
                {term.technicalDetail.assumptionsNote}
              </span>
            </span>
          ) : (
            content
          )}
        </span>
      ) : null}
    </span>
  );
}
