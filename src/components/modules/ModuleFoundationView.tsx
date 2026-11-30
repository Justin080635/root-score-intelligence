import { useMemo } from 'react';
import { ArrowRight, Check, Info } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { useOperationalWorkspace } from '../../services/operationalMockService';
import type { ModulePlaceholderSpec } from '../../types/foundation';
import { withWorkspaceMode } from '../../utils/navigation';
import { deriveReadinessFromOperationalSnapshot } from '../../utils/workspaceReadiness';
import { DiagramRenderer } from '../illustrations/DiagramRenderer';
import { AlertBanner } from '../ui/AlertBanner';
import { Card, CardContent, CardHeader } from '../ui/Card';
import { EditorialPhotoCard } from '../ui/EditorialPhotoCard';
import { EmptyState } from '../ui/EmptyState';
import { PageHeader } from '../ui/PageHeader';
import { StatusIndicator } from '../ui/StatusIndicator';

interface ModuleFoundationViewProps {
  spec: ModulePlaceholderSpec;
}

const ANALYTICAL_MODULE_IDS = new Set([
  'performance',
  'investments',
  'reports',
]);

export function ModuleFoundationView({ spec }: ModuleFoundationViewProps) {
  const [searchParams] = useSearchParams();
  const isDemoQuery = searchParams.get('mode') === 'demo';
  const { snapshot } = useOperationalWorkspace(isDemoQuery);
  const isDemoActive = isDemoQuery || snapshot.mode === 'demo';

  const isAnalyticalModule = ANALYTICAL_MODULE_IDS.has(spec.id);

  const readiness = useMemo(
    () => deriveReadinessFromOperationalSnapshot(snapshot, 'Current Workspace'),
    [snapshot],
  );

  const operationalStreams = readiness.streams.filter(
    (stream) => stream.id !== 'stream-profile',
  );
  const totalLocalRecords =
    snapshot.productionRecords.length +
    snapshot.inventoryItems.length +
    snapshot.inventoryMovements.length +
    snapshot.spoilageRecords.length +
    snapshot.energyRecords.length;

  const headerStatusLabel = isAnalyticalModule
    ? 'Analysis not yet available'
    : 'Backend persistence pending';

  const dynamicRequirementTitle = isAnalyticalModule
    ? totalLocalRecords > 0
      ? `${spec.title}: Analysis not yet available (local records ready for backend engine)`
      : `${spec.title}: Analysis not yet available (${readiness.workflowStateLabel ?? 'No data recorded'})`
    : spec.dataRequirementTitle;

  const dynamicRequirementDescription = isAnalyticalModule
    ? totalLocalRecords > 0
      ? `Your workspace currently holds ${snapshot.productionRecords.length} production batch(es), ${snapshot.inventoryItems.length} stock lot(s), ${snapshot.spoilageRecords.length} spoilage log(s), and ${snapshot.energyRecords.length} energy record(s) in temporary memory. ${spec.dataRequirementDescription} Analytical outputs remain unavailable until the backend intelligence engines are connected.`
      : `${spec.dataRequirementDescription} Start by entering records in Operations, Inventory & Spoilage, or Energy.`
    : spec.dataRequirementDescription;

  return (
    <div className="space-y-6">
      <PageHeader
        kicker={spec.sectionLabel}
        title={spec.title}
        description={spec.summary}
        metaItems={[
          `Module ${spec.route}`,
          isAnalyticalModule
            ? `${totalLocalRecords} local operational record(s)`
            : 'Workspace preview defaults',
          isDemoActive
            ? 'Sample SME Demo (temporary memory)'
            : 'Not persisted to backend yet',
        ]}
        actions={
          <StatusIndicator
            status={isAnalyticalModule ? 'not_connected' : 'pending_setup'}
            customLabel={headerStatusLabel}
          />
        }
      />

      {isAnalyticalModule ? (
        <Card>
          <CardHeader
            title="Upstream Data Readiness & Next Steps"
            description="Shows which operational records currently exist in workspace memory and why analytical outputs are not yet calculated."
            action={
              <StatusIndicator
                status={
                  readiness.workflowState === 'awaiting_confirmation'
                    ? 'loss_alert'
                    : readiness.workflowState === 'no_data' ||
                        readiness.workflowState === 'incomplete_data'
                      ? 'awaiting_data'
                      : 'pending_setup'
                }
                customLabel={readiness.workflowStateLabel ?? 'No data recorded'}
              />
            }
          />
          <div className="divide-y divide-[#DDE3DD]">
            {operationalStreams.map((stream) => (
              <div
                key={stream.id}
                className="flex flex-col gap-2 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6"
              >
                <div className="space-y-0.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      to={withWorkspaceMode(stream.moduleRoute, isDemoActive)}
                      className="text-xs font-semibold text-[#174B3A] hover:underline"
                    >
                      {stream.moduleLabel} — {stream.name}
                    </Link>
                    <span className="font-[family-name:var(--font-mono)] text-[11px] text-[#65736C] tabular-nums">
                      {stream.completenessLabel}
                    </span>
                  </div>
                  <p className="text-xs text-[#65736C]">{stream.note}</p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <StatusIndicator
                    status={stream.status}
                    customLabel={stream.workflowStateLabel}
                  />
                  <Link
                    to={withWorkspaceMode(stream.moduleRoute, isDemoActive)}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#DDE3DD] bg-white px-2.5 py-1 text-xs font-semibold text-[#174B3A] hover:border-[#347C65] hover:bg-[#E9EFE8] whitespace-nowrap"
                  >
                    <span>Open</span>
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-start justify-between gap-3 border-t border-[#DDE3DD] bg-[#F7F6F0]/60 px-5 py-3 text-xs text-[#65736C] sm:px-6">
            <div className="flex items-start gap-2">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#174B3A]" aria-hidden="true" />
              <span>
                <strong className="text-[#202B27]">Recommended next step:</strong>{' '}
                {readiness.recommendedNextAction}
              </span>
            </div>
            <Link
              to={withWorkspaceMode('/app', isDemoActive)}
              className="inline-flex shrink-0 items-center gap-1 font-semibold text-[#174B3A] hover:underline whitespace-nowrap"
            >
              <span>Review Overview Readiness</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </Card>
      ) : null}

      <EmptyState
        title={dynamicRequirementTitle}
        description={dynamicRequirementDescription}
        actionLabel={spec.primaryActionLabel}
        actionTo={withWorkspaceMode(spec.primaryActionRoute, isDemoActive)}
      />

      {spec.diagramType ? (
        <Card>
          <CardHeader
            title="Operational & Analytical Flow"
            description="How Root Score structures evidence, measurement boundaries, and assumptions in this module."
            action={
              <StatusIndicator
                status="not_connected"
                customLabel="Analysis not yet available"
              />
            }
          />
          <CardContent>
            <DiagramRenderer kind={spec.diagramType} />
          </CardContent>
        </Card>
      ) : null}

      {spec.editorialPhoto ? (
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <EditorialPhotoCard
              photo={spec.editorialPhoto}
              aspectClass="aspect-[16/10]"
            />
          </div>
          <Card className="lg:col-span-7">
            <CardHeader
              title={`What Belongs in ${spec.title} & Planned Capabilities`}
              description="Why this area matters and which workflows activate once backend persistence and engines are connected."
            />
            <div className="divide-y divide-[#DDE3DD]">
              {spec.plannedCapabilities.map((group) => (
                <div key={group.title} className="p-5 sm:p-6">
                  <h3 className="text-sm font-semibold text-[#202B27]">
                    {group.title}
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#65736C]">
                    {group.description}
                  </p>
                  <ul className="mt-3.5 space-y-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-[#202B27]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#347C65]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Card>
        </div>
      ) : (
        <Card>
          <CardHeader
            title={`What Belongs in ${spec.title} & Planned Capabilities`}
            description="Why this area matters and which workflows activate once backend persistence and engines are connected."
          />
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-b-xl bg-[#DDE3DD] md:grid-cols-2">
            {spec.plannedCapabilities.map((group) => (
              <div key={group.title} className="bg-white p-5 sm:p-6">
                <h3 className="text-sm font-semibold text-[#202B27]">
                  {group.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-[#65736C]">
                  {group.description}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#202B27]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#347C65]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Card>
      )}

      <AlertBanner
        tone="info"
        action={
          <Link
            to={withWorkspaceMode('/app', isDemoActive)}
            className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#174B3A] hover:text-[#347C65] whitespace-nowrap"
          >
            <span>Return to Overview</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        }
      >
        {spec.scopeBoundaryNote}
      </AlertBanner>
    </div>
  );
}
