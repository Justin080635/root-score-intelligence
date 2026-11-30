import { AlertCircle, AlertTriangle, ArrowRight, PlusCircle } from 'lucide-react';
import type { AttentionItem } from '../../utils/attentionItems';
import { withWorkspaceMode } from '../../utils/navigation';
import { Button, LinkButton } from '../ui/Button';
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
  const conciseItems = items.slice(0, 4);

  return (
    <Card tone="warm" radius="feature" className="flex h-full flex-col overflow-hidden">
      <CardHeader
        title="Needs your attention"
        description={
          isIllustrative
            ? 'Sample data gaps that affect how accurate your figures look.'
            : 'Simple next checks to unlock complete business insights.'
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
              customLabel={`${items.length} open`}
            />
          )
        }
      />

      <div className="flex-1 divide-y divide-[#DDE3DD]/85">
        {conciseItems.map((item) => {
          const Icon =
            item.severity === 'action_required'
              ? AlertCircle
              : AlertTriangle;
          const iconContainer =
            item.severity === 'action_required'
              ? 'bg-[#FBF0ED] text-[#C96C55] border-[#E9C2B8]'
              : item.severity === 'caution'
                ? 'bg-[#FDF7EA] text-[#B47E19] border-[#E9D3A3]'
                : 'bg-[#E9EFE8] text-[#347C65] border-[#C5D5CA]';

          return (
            <div
              key={item.id}
              className="flex flex-col gap-3 px-5 py-4 transition-colors duration-[180ms] hover:bg-white/75 sm:px-6"
            >
              <div className="flex items-start gap-3">
                <span
                  className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border ${iconContainer}`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <h3 className="text-[15px] font-semibold leading-snug text-[#202B27]">
                      {item.title}
                    </h3>
                    {item.isIllustrative ? (
                      <span className="font-[family-name:var(--font-mono)] text-xs font-medium text-[#6E4B0A]">
                        · Example
                      </span>
                    ) : null}
                  </div>
                  <p className="text-[13px] leading-relaxed text-[#4A5851]">
                    {item.whyItMatters}
                  </p>
                </div>
              </div>

              <div className="pl-10">
                {item.actionType === 'open_record_dialog' ? (
                  <Button variant="primary" size="sm" onClick={onAddRecord}>
                    <PlusCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{item.actionLabel}</span>
                  </Button>
                ) : (
                  <LinkButton
                    variant="secondary"
                    size="sm"
                    to={withWorkspaceMode(item.actionRoute ?? '/app', isIllustrative)}
                  >
                    <span>{item.actionLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </LinkButton>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
