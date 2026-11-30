import { useEffect, useMemo, useState } from 'react';
import {
  FileSpreadsheet,
  Factory,
  PlusCircle,
  Search,
} from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { CsvImportModal } from '../components/operational/CsvImportModal';
import {
  OperationalEvidenceBadge,
  TablePagination,
  WorkspaceModeToolbar,
} from '../components/operational/OperationalUiPrimitives';
import { ProductionBatchWizard } from '../components/operational/ProductionBatchWizard';
import { ProductionDetailDrawer } from '../components/operational/ProductionDetailDrawer';
import { Card } from '../components/ui/Card';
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
  MASS_UNIT_LABELS,
  filterProductionRecords,
  formatOptionalQuantity,
  summarizeEnteredBatchMasses,
} from '../utils/operationalValidation';

const STATUS_LABEL_MAP: Record<
  ProductionRecordStatus,
  { label: string; dotClass: string; textClass: string }
> = {
  completed: {
    label: 'Completed',
    dotClass: 'bg-[#347C65]',
    textClass: 'text-[#174B3A]',
  },
  draft: {
    label: 'Draft',
    dotClass: 'bg-[#65736C]',
    textClass: 'text-[#65736C]',
  },
  needs_review: {
    label: 'Needs review',
    dotClass: 'bg-[#C48C27]',
    textClass: 'text-[#6E4B0A]',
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

  const [wizardOpen, setWizardOpen] = useState(false);
  const [editingRecord, setEditingRecord] =
    useState<ProductionBatchRecord | null>(null);
  const [inspectingRecord, setInspectingRecord] =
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

  const columns: DataTableColumn<ProductionBatchRecord>[] = [
    {
      key: 'batchReference',
      header: 'Batch & Product',
      render: (row) => (
        <div className="min-w-[180px]">
          <button
            type="button"
            onClick={() => setInspectingRecord(row)}
            className="text-left font-[family-name:var(--font-mono)] text-xs font-semibold text-[#174B3A] hover:underline"
          >
            {row.batchReference}
          </button>
          <p className="mt-0.5 text-xs font-medium text-[#202B27]">
            {row.productName}
          </p>
        </div>
      ),
    },
    {
      key: 'productionDate',
      header: 'Date',
      numeric: true,
      render: (row) => (
        <span className="whitespace-nowrap text-[#65736C]">
          {row.productionDate}
        </span>
      ),
    },
    {
      key: 'materialsUsed',
      header: 'Materials Used',
      align: 'right',
      numeric: true,
      render: (row) => {
        const sum = summarizeEnteredBatchMasses(row);
        return (
          <span className="whitespace-nowrap text-[#202B27]">
            {sum.totalMaterialsInputKg !== null
              ? `${sum.totalMaterialsInputKg.toLocaleString('en-NG')} kg`
              : `${row.materialsUsed.length} item(s)`}
          </span>
        );
      },
    },
    {
      key: 'saleableOutput',
      header: 'Saleable Output',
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
      key: 'byProductsAndLosses',
      header: 'By-products / Losses',
      render: (row) => {
        const bpTotal = row.byProducts.reduce((acc, b) => acc + b.quantity, 0);
        const lossTotal = row.losses.reduce((acc, l) => acc + l.quantity, 0);
        return (
          <div className="whitespace-nowrap font-[family-name:var(--font-mono)] text-[11px] tabular-nums">
            <span className="text-[#174B3A]">
              By-prod: {bpTotal.toLocaleString('en-NG')} kg
            </span>
            <span className="mx-1.5 text-[#65736C]">·</span>
            <span className={lossTotal > 0 ? 'text-[#8F3824]' : 'text-[#65736C]'}>
              Loss: {lossTotal.toLocaleString('en-NG')} kg
            </span>
          </div>
        );
      },
    },
    {
      key: 'status',
      header: 'Status & Evidence',
      render: (row) => {
        const st = STATUS_LABEL_MAP[row.status];
        return (
          <div className="flex items-center gap-2 whitespace-nowrap">
            <span className={`inline-flex items-center gap-1.5 text-xs font-semibold ${st.textClass}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${st.dotClass}`} aria-hidden="true" />
              {st.label}
            </span>
            <OperationalEvidenceBadge status={row.evidenceStatus} />
          </div>
        );
      },
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'right',
      render: (row) => (
        <div className="inline-flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => setInspectingRecord(row)}
            className="text-xs font-semibold text-[#174B3A] hover:underline"
          >
            Details
          </button>
          <button
            type="button"
            onClick={() => {
              setEditingRecord(row);
              setWizardOpen(true);
            }}
            className="text-xs font-medium text-[#65736C] hover:text-[#202B27] hover:underline"
          >
            Edit
          </button>
        </div>
      ),
    },
  ];

  const completedCount = snapshot.productionRecords.filter(
    (r) => r.status === 'completed',
  ).length;
  const draftOrReviewCount = snapshot.productionRecords.length - completedCount;

  return (
    <div className="space-y-6">
      <PageHeader
        kicker="Workspace · Production & Materials"
        title="Operations"
        description="Log production batches step by step—keeping raw materials used, sellable finished goods, normal peels/bran, and processing losses cleanly separated."
        metaItems={[
          'Module /app/operations',
          `${snapshot.productionRecords.length} logged batch(es)`,
          'Backend engine calculates yields',
        ]}
        actions={
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setCsvOpen(true)}
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#DDE3DD] bg-white px-4 text-xs font-semibold text-[#174B3A] transition-colors hover:border-[#347C65] hover:bg-[#E9EFE8] whitespace-nowrap"
            >
              <FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
              <span>Import CSV</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setEditingRecord(null);
                setWizardOpen(true);
              }}
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#174B3A] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#347C65] whitespace-nowrap"
            >
              <PlusCircle className="h-4 w-4" aria-hidden="true" />
              <span>Log Production Batch</span>
            </button>
          </div>
        }
      />

      <WorkspaceModeToolbar
        mode={snapshot.mode}
        onChangeMode={handleModeChange}
        onResetDemo={() => service.resetDemoDataset()}
        lastDemoActionNotice={snapshot.lastDemoActionNotice}
        contextLabel="Production Batch Logbook"
        moduleGuidance="What belongs here: daily production batch inputs, saleable outputs, normal by-products (peels/bran), and process losses. Why it matters: establishes your yield and material-balance baseline. Next: logged batches update Overview readiness immediately in local memory; backend engines calculate final yield rates."
      />

      {snapshot.productionRecords.length === 0 ? (
        <Card className="space-y-4 p-5 sm:p-6">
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
          />
          <div className="flex flex-wrap items-center gap-3 border-t border-[#DDE3DD] pt-4 text-xs">
            <button
              type="button"
              onClick={() => handleModeChange('demo')}
              className="inline-flex h-9 items-center rounded-xl border border-[#DDE3DD] bg-[#F7F6F0] px-3.5 font-semibold text-[#174B3A] hover:border-[#347C65] hover:bg-[#E9EFE8]"
            >
              Load sample SME records
            </button>
            <button
              type="button"
              onClick={() => setCsvOpen(true)}
              className="inline-flex h-9 items-center rounded-xl border border-[#DDE3DD] bg-white px-3.5 font-semibold text-[#202B27] hover:bg-[#E9EFE8]"
            >
              Import batches from CSV
            </button>
          </div>
        </Card>
      ) : (
        <>
          {/* Summary Strip (Descriptive counts only — no authoritative yield math) */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Card className="p-5">
              <p className="text-xs font-medium text-[#65736C]">Logged batches</p>
              <p className="mt-1.5 font-[family-name:var(--font-mono)] text-2xl font-medium text-[#202B27] tabular-nums">
                {snapshot.productionRecords.length}
              </p>
              <p className="mt-1 text-[11px] text-[#65736C]">
                {completedCount} completed · {draftOrReviewCount} draft or review
              </p>
            </Card>
            <Card className="p-5">
              <p className="text-xs font-medium text-[#65736C]">
                Documented / evidence-backed
              </p>
              <p className="mt-1.5 font-[family-name:var(--font-mono)] text-2xl font-medium text-[#174B3A] tabular-nums">
                {
                  snapshot.productionRecords.filter(
                    (r) =>
                      r.evidenceStatus === 'supported_by_evidence' ||
                      r.evidenceStatus === 'recorded',
                  ).length
                }
              </p>
              <p className="mt-1 text-[11px] text-[#65736C]">
                Supporting documents are not externally verified
              </p>
            </Card>
            <Card className="p-5">
              <p className="text-xs font-medium text-[#65736C]">
                Batches with logged losses
              </p>
              <p className="mt-1.5 font-[family-name:var(--font-mono)] text-2xl font-medium text-[#8F3824] tabular-nums">
                {
                  snapshot.productionRecords.filter((r) => r.losses.length > 0)
                    .length
                }
              </p>
              <p className="mt-1 text-[11px] text-[#65736C]">
                Tracked separately from peels, bran, and husks
              </p>
            </Card>
          </div>

          {/* Search & Filters + Paginated Table */}
          <Card className="overflow-hidden">
            <div className="flex flex-col gap-3 border-b border-[#DDE3DD] p-4 sm:p-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="relative flex-1 lg:max-w-sm">
                <label htmlFor="prod-search" className="sr-only">
                  Search production batches
                </label>
                <Search
                  className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#65736C]"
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
                    className="mb-1 block text-[11px] font-semibold text-[#65736C]"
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
                    className="mb-1 block text-[11px] font-semibold text-[#65736C]"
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
                    className="mb-1 block text-[11px] font-semibold text-[#65736C]"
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
            />

            <TablePagination
              page={page}
              pageSize={PAGE_SIZE}
              totalItems={filteredRecords.length}
              onPageChange={setPage}
            />
          </Card>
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
        record={inspectingRecord}
        onClose={() => setInspectingRecord(null)}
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
