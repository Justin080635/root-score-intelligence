import { AlertCircle, AlertTriangle, ArrowRight, PlusCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { AttentionItem } from '../../utils/attentionItems';
import { withWorkspaceMode } from '../../utils/navigation';
import { Card, CardHeader } from '../ui/Card';
import { StatusIndicator } from '../ui/StatusIndicator';

interface AttentionQueueSectionProps {
  items: AttentionItem[];
  isIllustrative: boolean;
  onAddRecord: () => void;
}

export function AttentionQueueSection({
  items,
  isIllustrative,
  onAddRecord,
}: AttentionQueueSectionProps) {
  return (
    <Card className="border-[#C5D5CA]">
      <CardHeader
        title="What Needs Your Attention?"
        description={
          isIllustrative
            ? 'Top sample gaps and findings that affect your numbers and upgrade estimates.'
            : 'Next steps required before Root Score can analyse your materials, storage, and energy.'
        }
        action={
          isIllustrative ? (
            <StatusIndicator
              status="pending_setup"
              customLabel="Example priorities"
            />
          ) : (
            <StatusIndicator
              status="loss_alert"
              customLabel={`${items.length} actions needed`}
            />
          )
        }
      />

      <div className="divide-y divide-[#DDE3DD]">
        {items.map((item) => {
          const Icon =
            item.severity === 'action_required'
              ? AlertCircle
              : AlertTriangle;
          const iconTone =
            item.severity === 'action_required'
              ? 'text-[#C96C55]'
              : item.severity === 'caution'
                ? 'text-[#B47E19]'
                : 'text-[#347C65]';

          return (
            <div
              key={item.id}
              className="flex flex-col gap-3 px-5 py-4 transition-colors duration-150 hover:bg-[#F7F6F0]/55 sm:flex-row sm:items-center sm:justify-between sm:px-6"
            >
              <div className="flex items-start gap-3">
                <Icon
                  className={`mt-0.5 h-4 w-4 shrink-0 ${iconTone}`}
                  aria-hidden="true"
                />
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-semibold text-[#202B27]">
                      {item.title}
                    </h3>
                    {item.isIllustrative ? (
                      <span className="rounded border border-[#E9D3A3] bg-[#FDF7EA] px-1.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-medium text-[#6E4B0A]">
                        Example
                      </span>
                    ) : null}
                  </div>
                  <p className="text-xs leading-relaxed text-[#65736C]">
                    <span className="font-semibold text-[#202B27]">
                      Why it matters:
                    </span>{' '}
                    {item.whyItMatters}
                  </p>
                </div>
              </div>

              <div className="shrink-0 pl-7 sm:pl-4">
                {item.actionType === 'open_record_dialog' ? (
                  <button
                    type="button"
                    onClick={onAddRecord}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#174B3A] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#347C65] whitespace-nowrap"
                  >
                    <PlusCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{item.actionLabel}</span>
                  </button>
                ) : (
                  <Link
                    to={withWorkspaceMode(item.actionRoute ?? '/app', isIllustrative)}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#DDE3DD] bg-white px-3.5 py-2 text-xs font-semibold text-[#174B3A] transition-colors hover:border-[#347C65] hover:bg-[#E9EFE8] whitespace-nowrap"
                  >
                    <span>{item.actionLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
