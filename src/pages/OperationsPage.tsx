import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Factory,
  FileSpreadsheet,
  Maximize2,
  Pencil,
  PlusCircle,
  Search,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import operationsBackdrop from '../assets/images/operations_quality_review_1795982530505.jpg';
import { CsvImportModal } from '../components/operational/CsvImportModal';
import {
  OperationalEvidenceBadge,
  TablePagination,
  WorkspaceModeToolbar,
} from '../components/operational/OperationalUiPrimitives';
import { ProductionBatchWizard } from '../components/operational/ProductionBatchWizard';
import { ProductionDetailDrawer } from '../components/operational/ProductionDetailDrawer';
import { Button } from '../components/ui/Button';
import { Card, MetricCard } from '../components/ui/Card';
import { VisualisationCard } from '../components/ui/ChartFrame';
import { DataTable, type DataTableColumn } from '../components/ui/DataTable';
import { EmptyState } from '../components/ui/EmptyState';
import { SelectInput, TextInput } from '../components/ui/FormElements';
import { PageHeader } from '../components/ui/PageHeader';
import { useOperationalWorkspace } from '../services/operationalMockService';
import type {
  ProductionBatchRecord,
  ProductionRecordStatus,
} from '../types/operational';
import {
  LOSS_CATEGORY_META,
  MASS_UNIT_LABELS,
  filterProductionRecords,
  formatOptionalQuantity,
  summarizeEnteredBatchMasses,
} from '../utils/operationalValidation';

const STATUS_LABEL_MAP: Record<
  ProductionRecordStatus,
  { label: string; textClass: string; Icon: typeof CheckCircle2 }
> = {
  completed: {
    label: 'Completed',
    textClass: 'text-[#174B3A]',
    Icon: CheckCircle2,
  },
  draft: {
    label: 'Draft',
    textClass: 'text-[#4A5851]',
    Icon: Clock,
  },
  needs_review: {
    label: 'Needs review',
    textClass: 'text-[#6E4B0A]',
    Icon: AlertTriangle,
  },
};

const PAGE_SIZE = 5;

export function OperationsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const isDemoQuery = searchParams.get('mode') === 'demo';
  const { snapshot, service } = useOperationalWorkspace(isDemoQuery);

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [page, setPage] = useState(1);

  const [selectedBatchId, setSelectedBatchId] = useState<string | null>(null);
  const [confirmDeleteSelected, setConfirmDeleteSelected] = useState(false);

  const [wizardOpen, setWizardOpen] = useState(false);
  const [editingRecord, setEditingRecord] =
    useState<ProductionBatchRecord | null>(null);
  const [drawerRecord, setDrawerRecord] =
    useState<ProductionBatchRecord | null>(null);
  const [csvOpen, setCsvOpen] = useState(false);

  useEffect(() => {
    if (searchParams.get('import') === 'csv') {
      setCsvOpen(true);
    }
  }, [searchParams]);

  const handleModeChange = (nextMode: 'clean' | 'demo') => {
    service.setMode(nextMode);
    setPage(1);
    setSelectedBatchId(null);
    const next = new URLSearchParams(searchParams);
    if (nextMode === 'demo') {
      next.set('mode', 'demo');
    } else {
      next.delete('mode');
    }
    setSearchParams(next, { replace: true });
  };

  const filteredRecords = useMemo(
    () =>
      filterProductionRecords(snapshot.productionRecords, {
        search,
        status: statusFilter,
        dateFrom,
        dateTo,
      }),
    [snapshot.productionRecords, search, statusFilter, dateFrom, dateTo],
  );

  useEffect(() => {
    setPage(1);
  }, [search, statusFilter, dateFrom, dateTo, snapshot.mode]);

  const paginatedRecords = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filteredRecords.slice(start, start + PAGE_SIZE);
  }, [filteredRecords, page]);

  // Keep master-detail inspector synced with visible filtered list
  const selectedRecord = useMemo(() => {
    if (filteredRecords.length === 0) return null;
    return (
      filteredRecords.find((r) => r.id === selectedBatchId) ??
      paginatedRecords[0] ??
      filteredRecords[0]
    );
  }, [filteredRecords, paginatedRecords, selectedBatchId]);

  useEffect(() => {
    setConfirmDeleteSelected(false);
  }, [selectedRecord?.id]);

  const selectedMassSummary = useMemo(
    () => (selectedRecord ? summarizeEnteredBatchMasses(selectedRecord) : null),
    [selectedRecord],
  );

  const columns: DataTableColumn<ProductionBatchRecord>[] = [
    {
      key: 'batchReference',
      header: 'Batch & Product',
      render: (row) => (
        <div className="min-w-[140px]">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedBatchId(row.id);
              }}
              className="text-left font-[family-name:var(--font-mono)] text-xs font-semibold text-[#174B3A] hover:underline"
            >
              {row.batchReference}
            </button>
            <span className="font-[family-name:var(--font-mono)] text-[11px] text-[#65736C] tabular-nums">
              {row.productionDate}
            </span>
          </div>
          <p className="mt-0.5 text-xs font-medium text-[#202B27]">
            {row.productName}
          </p>
        </div>
      ),
    },
    {
      key: 'materialsUsed',
      header: 'Inputs',
      align: 'right',
      numeric: true,
      render: (row) => {
        const sum = summarizeEnteredBatchMasses(row);
        return (
          <span className="whitespace-nowrap text-[#202B27]">
            {sum.totalMaterialsInputKg !== null
              ? `${sum.totalMaterialsInputKg.toLocaleString('en-NG')} kg`
              : `${row.materialsUsed.length} ${row.materialsUsed.length === 1 ? 'item' : 'items'}`}
          </span>
        );
      },
    },
    {
      key: 'saleableOutput',
      header: 'Output',
      align: 'right',
      numeric: true,
      render: (row) => (
        <span className="whitespace-nowrap font-semibold text-[#174B3A]">
          {formatOptionalQuantity(
            row.saleableOutput.quantity,
            MASS_UNIT_LABELS[row.saleableOutput.unit],
          )}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => {
        const st = STATUS_LABEL_MAP[row.status];
        const StatusIcon = st.Icon;
        return (
          <span className={`inline-flex items-center gap-1.5 text-xs font-semibold whitespace-nowrap ${st.textClass}`}>
            <StatusIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{st.label}</span>
          </span>
        );
      },
    },
  ];

  const completedCount = snapshot.productionRecords.filter(
    (r) => r.status === 'completed',
  ).length;
  const draftOrReviewCount = snapshot.productionRecords.length - completedCount;
  const documentedCount = snapshot.productionRecords.filter(
    (r) =>
      r.evidenceStatus === 'supported_by_evidence' ||
      r.evidenceStatus === 'recorded',
  ).length;
  const batchesWithLossesCount = snapshot.productionRecords.filter(
    (r) => r.losses.length > 0,
  ).length;

  return (
    <div className="space-y-6">
      <PageHeader
        kicker="Workspace · Production & Materials"
        title="Operations"
        description="What has my business produced, and what happened to the materials used? Track every batch from raw intake through finished output, by-products, and losses."
        metaItems={[
          `${snapshot.productionRecords.length} logged ${snapshot.productionRecords.length === 1 ? 'batch' : 'batches'}`,
          `${completedCount} completed`,
          'Master-detail batch workspace',
        ]}
        visualSrc={operationsBackdrop}
        visualAlt="Production supervisor reviewing batch quality logs"
        actions={
          <div className="flex flex-wrap items-center gap-2.5">
            <Button variant="secondary" size="md" onClick={() => setCsvOpen(true)}>
              <FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
              <span>Import CSV</span>
            </Button>
            <Button
              variant="primary"
              size="md"
              onClick={() => {
                setEditingRecord(null);
                setWizardOpen(true);
              }}
            >
              <PlusCircle className="h-4 w-4" aria-hidden="true" />
              <span>Log Production Batch</span>
            </Button>
          </div>
        }
      />

      <WorkspaceModeToolbar
        mode={snapshot.mode}
        onChangeMode={handleModeChange}
        onResetDemo={() => service.resetDemoDataset()}
        lastDemoActionNotice={snapshot.lastDemoActionNotice}
        contextLabel="Production Batch Logbook"
        moduleGuidance="What belongs here: daily production batch inputs, saleable outputs, normal by-products (peels/bran), and process losses. Select any row in the batch list to inspect its full material reconciliation inline."
      />

      {snapshot.productionRecords.length === 0 ? (
        <Card tone="glass" radius="feature" className="space-y-4 p-5 sm:p-6">
          <EmptyState
            icon={Factory}
            visualSrc="/src/assets/images/resource_balance_object_1796031329468.jpg"
            visualAlt="Balanced raw input and output scale sculptural reference"
            title="No production batch records logged yet"
            description="Record your first production batch using the guided 5-step form, upload a CSV sheet, or load the Ogun Valley sample records to explore how materials, outputs, by-products, and losses are tracked."
            actionLabel="Log First Batch"
            onAction={() => {
              setEditingRecord(null);
              setWizardOpen(true);
            }}
            secondaryActionLabel="Load sample SME records"
            onSecondaryAction={() => handleModeChange('demo')}
          />
          <div className="flex flex-wrap items-center gap-3 border-t border-[#DDE3DD] pt-4 text-xs">
            <Button variant="secondary" size="sm" onClick={() => setCsvOpen(true)}>
              Import batches from CSV
            </Button>
          </div>
        </Card>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <MetricCard
              label="Logged batches"
              value={String(snapshot.productionRecords.length)}
              valueTone="default"
              accentColor="sage"
              icon={<Factory className="h-4 w-4" aria-hidden="true" />}
              context={`${completedCount} completed · ${draftOrReviewCount} draft or review`}
            />
            <MetricCard
              label="Documented / evidence-backed"
              value={String(documentedCount)}
              valueTone="forest"
              accentColor="forest"
              icon={<ShieldCheck className="h-4 w-4" aria-hidden="true" />}
              context="Supporting documents are not externally verified"
            />
            <MetricCard
              label="Batches with logged losses"
              value={String(batchesWithLossesCount)}
              valueTone="terracotta"
              accentColor="terracotta"
              icon={<AlertTriangle className="h-4 w-4" aria-hidden="true" />}
              context="Tracked separately from peels, bran, and husks"
            />
          </div>

          {(() => {
            const kgTotals = filteredRecords.reduce(
              (acc, rec) => {
                const s = summarizeEnteredBatchMasses(rec);
                if (s.totalMaterialsInputKg !== null) {
                  acc.input += s.totalMaterialsInputKg;
                  acc.saleable += s.saleableOutputKg ?? 0;
                  acc.byProducts += s.totalByProductsKg ?? 0;
                  acc.losses += s.totalRecordedLossesKg ?? 0;
                  if (s.unaccountedDifferenceKg && s.unaccountedDifferenceKg > 0) {
                    acc.unaccounted += s.unaccountedDifferenceKg;
                  }
                }
                return acc;
              },
              { input: 0, saleable: 0, byProducts: 0, losses: 0, unaccounted: 0 },
            );

            if (kgTotals.input <= 0) return null;

            const parts = [
              {
                label: 'Sellable product',
                kg: kgTotals.saleable,
                gradient: 'linear-gradient(90deg, #174B3A 0%, #2B6D57 100%)',
                dot: '#174B3A',
              },
              {
                label: 'Normal by-products',
                kg: kgTotals.byProducts,
                gradient: 'linear-gradient(90deg, #347C65 0%, #64A48E 100%)',
                dot: '#347C65',
              },
              {
                label: 'Recorded losses',
                kg: kgTotals.losses,
                gradient: 'linear-gradient(90deg, #C96C55 0%, #DF8973 100%)',
                dot: '#C96C55',
              },
              {
                label: 'Unaccounted gap',
                kg: kgTotals.unaccounted,
                gradient: 'linear-gradient(90deg, #D9A441 0%, #E7BE6A 100%)',
                dot: '#D9A441',
              },
            ].filter((p) => p.kg > 0);

            const denom = Math.max(
              1,
              parts.reduce((sum, p) => sum + p.kg, 0),
            );

            return (
              <VisualisationCard
                title="Entered batch output & loss split"
                description="Proportional breakdown of entered kilogram weights across your filtered batches (backend engines confirm final yields)."
                unitLabel="kg entered"
                periodLabel={`${filteredRecords.length} ${filteredRecords.length === 1 ? 'batch' : 'batches'}`}
                legend={[
                  { label: 'Sellable product', colorHex: '#174B3A' },
                  { label: 'By-products', colorHex: '#347C65' },
                  { label: 'Losses', colorHex: '#C96C55' },
                  { label: 'Unaccounted', colorHex: '#D9A441' },
                ]}
              >
                <div className="space-y-3">
                  <div className="flex h-4 w-full overflow-hidden rounded-full bg-[#E9EFE8] p-0.5">
                    {parts.map((part) => (
                      <div
                        key={part.label}
                        title={`${part.label}: ${part.kg.toLocaleString('en-NG')} kg (${Math.round((part.kg / denom) * 100)}%)`}
                        style={{
                          width: `${(part.kg / denom) * 100}%`,
                          background: part.gradient,
                        }}
                        className="h-full border-r border-white/50 first:rounded-l-full last:rounded-r-full last:border-r-0"
                      />
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {parts.map((part) => (
                      <div
                        key={part.label}
                        className="rounded-xl border border-[#DDE3DD]/85 bg-[#F7F6F0]/75 px-3 py-2.5 text-xs"
                      >
                        <div className="flex items-center gap-1.5 text-[#4A5851]">
                          <span
                            className="h-2 w-2 rounded-xs"
                            style={{ backgroundColor: part.dot }}
                            aria-hidden="true"
                          />
                          <span className="font-medium">{part.label}</span>
                        </div>
                        <p className="mt-1 font-[family-name:var(--font-mono)] text-sm font-semibold text-[#202B27] tabular-nums">
                          {part.kg.toLocaleString('en-NG')} kg{' '}
                          <span className="text-[11px] font-normal text-[#4A5851]">
                            ({Math.round((part.kg / denom) * 100)}%)
                          </span>
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </VisualisationCard>
            );
          })()}

          {/* Master-Detail Batch List & Selected Batch Inspector */}
          <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-12">
            {/* Master Column: Search, Filters & Batch List */}
            <Card tone="default" radius="feature" className="overflow-hidden xl:col-span-7">
              <div className="flex flex-col gap-3 border-b border-[#DDE3DD] bg-[#E9EFE8]/35 p-4 sm:p-5">
                <div className="relative">
                  <label htmlFor="prod-search" className="sr-only">
                    Search production batches
                  </label>
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#4A5851]"
                    aria-hidden="true"
                  />
                  <TextInput
                    id="prod-search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search batch ref, product, crop, or slip..."
                    className="pl-9"
                  />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="prod-status-filter"
                      className="mb-1 block text-xs font-semibold text-[#4A5851]"
                    >
                      Batch status
                    </label>
                    <SelectInput
                      id="prod-status-filter"
                      value={statusFilter}
                      onChange={(e) => setStatusFilter(e.target.value)}
                      options={[
                        { value: 'all', label: 'All statuses' },
                        { value: 'completed', label: 'Completed' },
                        { value: 'draft', label: 'Draft' },
                        { value: 'needs_review', label: 'Needs review' },
                      ]}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="prod-date-from"
                      className="mb-1 block text-xs font-semibold text-[#4A5851]"
                    >
                      From date
                    </label>
                    <TextInput
                      id="prod-date-from"
                      type="date"
                      value={dateFrom}
                      onChange={(e) => setDateFrom(e.target.value)}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="prod-date-to"
                      className="mb-1 block text-xs font-semibold text-[#4A5851]"
                    >
                      To date
                    </label>
                    <TextInput
                      id="prod-date-to"
                      type="date"
                      value={dateTo}
                      onChange={(e) => setDateTo(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              <DataTable
                caption="Production batch records"
                columns={columns}
                rows={paginatedRecords}
                getRowKey={(row) => row.id}
                emptyMessage="No production batches match your current filters"
                emptyDetail="Clear the search box or adjust the date and status filters to view logged batches."
                onRowClick={(row) => setSelectedBatchId(row.id)}
                isRowSelected={(row) => selectedRecord?.id === row.id}
                mobileCardRender={(row) => {
                  const st = STATUS_LABEL_MAP[row.status];
                  const StatusIcon = st.Icon;
                  const sum = summarizeEnteredBatchMasses(row);
                  const isSelected = selectedRecord?.id === row.id;
                  return (
                    <div className="space-y-2.5 text-xs">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-[family-name:var(--font-mono)] font-semibold text-[#174B3A]">
                            {row.batchReference}
                            {isSelected ? ' · Selected' : ''}
                          </p>
                          <p className="mt-0.5 text-sm font-semibold text-[#202B27]">
                            {row.productName}
                          </p>
                        </div>
                        <span className="font-[family-name:var(--font-mono)] text-[#4A5851]">
                          {row.productionDate}
                        </span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 rounded-lg bg-[#F7F6F0] p-2.5 font-[family-name:var(--font-mono)] tabular-nums">
                        <div>
                          <span className="text-[#4A5851]">Input: </span>
                          <span className="font-semibold text-[#202B27]">
                            {sum.totalMaterialsInputKg !== null
                              ? `${sum.totalMaterialsInputKg.toLocaleString('en-NG')} kg`
                              : `${row.materialsUsed.length} items`}
                          </span>
                        </div>
                        <div>
                          <span className="text-[#4A5851]">Output: </span>
                          <span className="font-semibold text-[#174B3A]">
                            {formatOptionalQuantity(
                              row.saleableOutput.quantity,
                              MASS_UNIT_LABELS[row.saleableOutput.unit],
                            )}
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className={`inline-flex items-center gap-1 font-semibold ${st.textClass}`}>
                          <StatusIcon className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{st.label}</span>
                        </span>
                        <OperationalEvidenceBadge status={row.evidenceStatus} />
                      </div>
                    </div>
                  );
                }}
              />

              <TablePagination
                page={page}
                pageSize={PAGE_SIZE}
                totalItems={filteredRecords.length}
                onPageChange={setPage}
              />
            </Card>

            {/* Detail Column: Sticky Selected Batch Inspector */}
            <aside
              aria-label="Selected production batch details"
              className="xl:col-span-5 xl:sticky xl:top-24"
            >
              {selectedRecord && selectedMassSummary ? (
                <Card tone="selected" radius="feature" className="overflow-hidden">
                  <div className="border-b border-[#174B3A]/12 bg-[#E9EFE8]/60 px-5 py-4">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <p className="font-[family-name:var(--font-mono)] text-xs font-semibold text-[#347C65]">
                          {selectedRecord.batchReference} · {selectedRecord.skuCode}
                        </p>
                        <h2 className="mt-0.5 text-lg font-bold tracking-tight text-[#174B3A]">
                          {selectedRecord.productName}
                        </h2>
                      </div>
                      <button
                        type="button"
                        onClick={() => setDrawerRecord(selectedRecord)}
                        className="inline-flex items-center gap-1 rounded-lg border border-[#174B3A]/15 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#174B3A] hover:bg-[#E9EFE8]"
                      >
                        <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Full view</span>
                      </button>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-2 text-[#4A5851]">
                        <span>Date:</span>
                        <span className="font-[family-name:var(--font-mono)] font-semibold text-[#202B27]">
                          {selectedRecord.productionDate}
                        </span>
                      </div>
                      <OperationalEvidenceBadge status={selectedRecord.evidenceStatus} />
                    </div>
                  </div>

                  <div className="space-y-4 p-5">
                    {/* Quick Batch Balance Metrics */}
                    <div className="grid grid-cols-2 gap-2.5">
                      <div className="rounded-xl border border-[#DDE3DD] bg-white p-3">
                        <p className="text-[11px] font-medium text-[#4A5851]">
                          Raw material input
                        </p>
                        <p className="mt-1 font-[family-name:var(--font-mono)] text-base font-semibold text-[#202B27] tabular-nums">
                          {selectedMassSummary.totalMaterialsInputKg !== null
                            ? `${selectedMassSummary.totalMaterialsInputKg.toLocaleString('en-NG')} kg`
                            : `${selectedRecord.materialsUsed.length} items`}
                        </p>
                      </div>
                      <div className="rounded-xl border border-[#DDE3DD] bg-white p-3">
                        <p className="text-[11px] font-medium text-[#4A5851]">
                          Saleable finished output
                        </p>
                        <p className="mt-1 font-[family-name:var(--font-mono)] text-base font-semibold text-[#174B3A] tabular-nums">
                          {formatOptionalQuantity(
                            selectedRecord.saleableOutput.quantity,
                            MASS_UNIT_LABELS[selectedRecord.saleableOutput.unit],
                          )}
                        </p>
                      </div>
                    </div>

                    {/* Inline Batch Mass Balance Bar */}
                    {selectedMassSummary.totalMaterialsInputKg !== null &&
                    selectedMassSummary.totalMaterialsInputKg > 0 ? (() => {
                      const batchParts = [
                        {
                          label: 'Saleable',
                          kg: selectedMassSummary.saleableOutputKg ?? 0,
                          color: '#174B3A',
                        },
                        {
                          label: 'By-products',
                          kg: selectedMassSummary.totalByProductsKg ?? 0,
                          color: '#347C65',
                        },
                        {
                          label: 'Losses',
                          kg: selectedMassSummary.totalRecordedLossesKg ?? 0,
                          color: '#C96C55',
                        },
                        {
                          label: 'Unaccounted',
                          kg: Math.max(0, selectedMassSummary.unaccountedDifferenceKg ?? 0),
                          color: '#D9A441',
                        },
                      ].filter((p) => p.kg > 0);
                      const batchDenom = Math.max(
                        1,
                        batchParts.reduce((s, p) => s + p.kg, 0),
                      );
                      return (
                        <div className="rounded-xl border border-[#DDE3DD] bg-white p-3 space-y-2">
                          <div className="flex items-center justify-between text-[11px]">
                            <span className="font-semibold text-[#174B3A]">
                              Entered batch weight split
                            </span>
                            <span className="font-[family-name:var(--font-mono)] text-[#4A5851] tabular-nums">
                              {selectedRecord.status === 'draft'
                                ? 'Draft — awaiting final output'
                                : `${batchDenom.toLocaleString('en-NG')} kg accounted`}
                            </span>
                          </div>
                          {batchParts.length > 0 ? (
                            <>
                              <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-[#E9EFE8]">
                                {batchParts.map((part) => (
                                  <div
                                    key={part.label}
                                    title={`${part.label}: ${part.kg.toLocaleString('en-NG')} kg`}
                                    style={{
                                      width: `${(part.kg / batchDenom) * 100}%`,
                                      backgroundColor: part.color,
                                    }}
                                    className="h-full border-r border-white/50 last:border-r-0"
                                  />
                                ))}
                              </div>
                              <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-[#4A5851]">
                                {batchParts.map((part) => (
                                  <span key={part.label} className="inline-flex items-center gap-1">
                                    <span
                                      className="h-2 w-2 rounded-xs"
                                      style={{ backgroundColor: part.color }}
                                      aria-hidden="true"
                                    />
                                    <span>{part.label}</span>
                                    <span className="font-[family-name:var(--font-mono)] font-semibold text-[#202B27] tabular-nums">
                                      {Math.round((part.kg / batchDenom) * 100)}%
                                    </span>
                                  </span>
                                ))}
                              </div>
                            </>
                          ) : null}
                        </div>
                      );
                    })() : null}

                    {/* Inputs Used */}
                    <div>
                      <h3 className="text-xs font-semibold text-[#174B3A]">
                        Inputs used ({selectedRecord.materialsUsed.length})
                      </h3>
                      <ul className="mt-1.5 divide-y divide-[#DDE3DD] rounded-xl border border-[#DDE3DD] bg-white">
                        {selectedRecord.materialsUsed.map((m) => (
                          <li
                            key={m.id}
                            className="flex items-center justify-between px-3.5 py-2 text-xs"
                          >
                            <span className="font-medium text-[#202B27]">
                              {m.materialName}
                            </span>
                            <span className="font-[family-name:var(--font-mono)] font-semibold text-[#202B27] tabular-nums">
                              {formatOptionalQuantity(m.quantity, MASS_UNIT_LABELS[m.unit])}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* By-products & Recorded Losses */}
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div className="rounded-xl border border-[#DDE3DD] bg-white p-3.5 text-xs">
                        <p className="font-semibold text-[#347C65]">
                          Normal by-products
                        </p>
                        {selectedRecord.byProducts.length === 0 ? (
                          <p className="mt-1 text-[#4A5851]">None logged</p>
                        ) : (
                          <ul className="mt-1.5 space-y-1">
                            {selectedRecord.byProducts.map((bp) => (
                              <li
                                key={bp.id}
                                className="flex items-center justify-between gap-2 text-[#202B27]"
                              >
                                <span className="truncate">{bp.description}</span>
                                <span className="font-[family-name:var(--font-mono)] font-medium tabular-nums shrink-0">
                                  {formatOptionalQuantity(bp.quantity, MASS_UNIT_LABELS[bp.unit])}
                                </span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>

                      <div className="rounded-xl border border-[#DDE3DD] bg-white p-3.5 text-xs">
                        <p className="font-semibold text-[#8F3824]">
                          Recorded losses
                        </p>
                        {selectedRecord.losses.length === 0 ? (
                          <p className="mt-1 text-[#4A5851]">None logged</p>
                        ) : (
                          <ul className="mt-1.5 space-y-1">
                            {selectedRecord.losses.map((loss) => (
                              <li
                                key={loss.id}
                                className="flex items-center justify-between gap-2 text-[#202B27]"
                              >
                                <span className="truncate">
                                  {LOSS_CATEGORY_META[loss.category].label}
                                </span>
                                <span className="font-[family-name:var(--font-mono)] font-semibold text-[#8F3824] tabular-nums shrink-0">
                                  {formatOptionalQuantity(loss.quantity, MASS_UNIT_LABELS[loss.unit])}
                                </span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>

                    {/* Unexplained Difference Alert */}
                    {selectedMassSummary.unaccountedDifferenceKg !== null &&
                    selectedMassSummary.unaccountedDifferenceKg > 0 ? (
                      <div className="rounded-xl border border-[#E9D3A3] bg-[#FDF7EA] px-3.5 py-2.5 text-xs text-[#6E4B0A]">
                        <span className="font-semibold">Unaccounted mass difference: </span>
                        <span className="font-[family-name:var(--font-mono)] font-semibold tabular-nums">
                          {selectedMassSummary.unaccountedDifferenceKg.toLocaleString('en-NG')} kg
                        </span>{' '}
                        — kept separate until verified (never assumed to be waste).
                      </div>
                    ) : null}

                    {/* Reference & Notes */}
                    <div className="space-y-1 border-t border-[#DDE3DD] pt-3 text-xs text-[#4A5851]">
                      <p>
                        <strong className="text-[#202B27]">Evidence ref:</strong>{' '}
                        <span className="font-[family-name:var(--font-mono)]">
                          {selectedRecord.evidenceReference || 'None attached'}
                        </span>
                      </p>
                      <p>
                        <strong className="text-[#202B27]">Notes:</strong>{' '}
                        {selectedRecord.notes || 'No supervisor notes added.'}
                      </p>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#DDE3DD] pt-3.5">
                      {confirmDeleteSelected ? (
                        <div className="flex items-center gap-2 text-xs">
                          <span className="font-semibold text-[#8F3824]">Delete batch?</span>
                          <button
                            type="button"
                            onClick={() => {
                              service.deleteProductionRecord(selectedRecord.id);
                              setConfirmDeleteSelected(false);
                              setSelectedBatchId(null);
                            }}
                            className="rounded-md bg-[#8F3824] px-2.5 py-1 font-semibold text-white hover:bg-[#C96C55]"
                          >
                            Confirm
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteSelected(false)}
                            className="px-2 py-1 text-[#4A5851] hover:text-[#202B27]"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <Button
                          variant="danger"
                          size="sm"
                          onClick={() => setConfirmDeleteSelected(true)}
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Delete</span>
                        </Button>
                      )}

                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => {
                          setEditingRecord(selectedRecord);
                          setWizardOpen(true);
                        }}
                      >
                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Edit Batch</span>
                      </Button>
                    </div>
                  </div>
                </Card>
              ) : (
                <Card tone="warm" radius="feature" className="p-6 text-center text-xs text-[#4A5851]">
                  Select a batch from the list to inspect its inputs, saleable output, by-products, and recorded losses.
                </Card>
              )}
            </aside>
          </div>
        </>
      )}

      <ProductionBatchWizard
        open={wizardOpen}
        editingRecord={editingRecord}
        skus={snapshot.skus}
        inventoryItems={snapshot.inventoryItems}
        onClose={() => {
          setWizardOpen(false);
          setEditingRecord(null);
        }}
        onSave={(payload, editingId) => {
          if (editingId) {
            service.updateProductionRecord(editingId, payload);
          } else {
            service.createProductionRecord(payload);
          }
        }}
      />

      <ProductionDetailDrawer
        record={drawerRecord}
        onClose={() => setDrawerRecord(null)}
        onEdit={(record) => {
          setEditingRecord(record);
          setWizardOpen(true);
        }}
        onDelete={(id) => service.deleteProductionRecord(id)}
      />

      <CsvImportModal
        open={csvOpen}
        defaultDataset="production"
        service={service}
        onClose={() => setCsvOpen(false)}
      />
    </div>
  );
}
