import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeftRight,
  Boxes,
  FileSpreadsheet,
  PackageMinus,
  PackagePlus,
  Search,
  SlidersHorizontal,
} from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { CsvImportModal } from '../components/operational/CsvImportModal';
import {
  InventoryActionModal,
  type InventoryActionKind,
} from '../components/operational/InventoryActionModal';
import { InventoryItemDrawer } from '../components/operational/InventoryItemDrawer';
import {
  OperationalEvidenceBadge,
  TablePagination,
  WorkspaceModeToolbar,
} from '../components/operational/OperationalUiPrimitives';
import { SpoilageRecordModal } from '../components/operational/SpoilageRecordModal';
import { AlertBanner } from '../components/ui/AlertBanner';
import { Card } from '../components/ui/Card';
import { DataTable, type DataTableColumn } from '../components/ui/DataTable';
import { EmptyState } from '../components/ui/EmptyState';
import { SelectInput, TextInput } from '../components/ui/FormElements';
import { PageHeader } from '../components/ui/PageHeader';
import { useOperationalWorkspace } from '../services/operationalMockService';
import type {
  InventoryItem,
  InventoryMovement,
  SpoilageRecord,
} from '../types/operational';
import {
  LOSS_CATEGORY_META,
  MASS_UNIT_LABELS,
  MATERIAL_CATEGORY_LABELS,
  SPOILAGE_CAUSE_LABELS,
  STOCK_STATUS_LABELS,
  STORAGE_LOCATION_LABELS,
  formatOptionalQuantity,
} from '../utils/operationalValidation';

type InventoryTab = 'stock' | 'movements' | 'spoilage';

const STOCK_STATUS_META: Record<
  string,
  { dotClass: string; textClass: string }
> = {
  healthy: { dotClass: 'bg-[#347C65]', textClass: 'text-[#174B3A]' },
  low_stock: { dotClass: 'bg-[#C48C27]', textClass: 'text-[#6E4B0A]' },
  ageing_risk: { dotClass: 'bg-[#C96C55]', textClass: 'text-[#8F3824]' },
  quarantined: { dotClass: 'bg-[#C96C55]', textClass: 'text-[#8F3824]' },
  empty: { dotClass: 'bg-[#65736C]', textClass: 'text-[#65736C]' },
};

const PAGE_SIZE = 6;

export function InventoryPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const isDemoQuery = searchParams.get('mode') === 'demo';
  const { snapshot, service } = useOperationalWorkspace(isDemoQuery);

  const [activeTab, setActiveTab] = useState<InventoryTab>('stock');
  const [search, setSearch] = useState('');
  const [locationFilter, setLocationFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [page, setPage] = useState(1);

  const [actionType, setActionType] = useState<InventoryActionKind>(null);
  const [preselectedItem, setPreselectedItem] = useState<InventoryItem | null>(null);
  const [spoilageOpen, setSpoilageOpen] = useState(false);
  const [inspectingItem, setInspectingItem] = useState<InventoryItem | null>(null);
  const [csvOpen, setCsvOpen] = useState(false);

  useEffect(() => {
    if (searchParams.get('import') === 'csv') {
      setCsvOpen(true);
    }
  }, [searchParams]);

  useEffect(() => {
    setPage(1);
  }, [activeTab, search, locationFilter, categoryFilter, snapshot.mode]);

  const handleModeChange = (nextMode: 'clean' | 'demo') => {
    service.setMode(nextMode);
    const next = new URLSearchParams(searchParams);
    if (nextMode === 'demo') {
      next.set('mode', 'demo');
    } else {
      next.delete('mode');
    }
    setSearchParams(next, { replace: true });
  };

  const filteredStock = useMemo(() => {
    const q = search.trim().toLowerCase();
    return snapshot.inventoryItems.filter((item) => {
      if (locationFilter !== 'all' && item.location !== locationFilter) return false;
      if (categoryFilter !== 'all' && item.category !== categoryFilter) return false;
      if (q) {
        const hay = `${item.materialName} ${item.supplierOrReference ?? ''} ${item.locationDetail ?? ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [snapshot.inventoryItems, search, locationFilter, categoryFilter]);

  const filteredMovements = useMemo(() => {
    const q = search.trim().toLowerCase();
    return snapshot.inventoryMovements.filter((m) => {
      if (
        locationFilter !== 'all' &&
        m.originLocation !== locationFilter &&
        m.destinationLocation !== locationFilter
      ) {
        return false;
      }
      if (q) {
        const hay = `${m.materialName} ${m.reference} ${m.reason ?? ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [snapshot.inventoryMovements, search, locationFilter]);

  const filteredSpoilage = useMemo(() => {
    const q = search.trim().toLowerCase();
    return snapshot.spoilageRecords.filter((s) => {
      if (locationFilter !== 'all' && s.location !== locationFilter) return false;
      if (q) {
        const hay = `${s.affectedMaterial} ${s.evidenceReference ?? ''} ${s.causeDetail ?? ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [snapshot.spoilageRecords, search, locationFilter]);

  const stockColumns: DataTableColumn<InventoryItem>[] = [
    {
      key: 'material',
      header: 'Material & Category',
      render: (row) => (
        <div className="min-w-[180px]">
          <button
            type="button"
            onClick={() => setInspectingItem(row)}
            className="text-left text-xs font-semibold text-[#174B3A] hover:underline"
          >
            {row.materialName}
          </button>
          <p className="mt-0.5 text-[11px] text-[#65736C]">
            {MATERIAL_CATEGORY_LABELS[row.category]}
          </p>
        </div>
      ),
    },
    {
      key: 'location',
      header: 'Storage Location',
      render: (row) => (
        <div>
          <span className="text-xs font-medium text-[#202B27]">
            {STORAGE_LOCATION_LABELS[row.location]}
          </span>
          {row.locationDetail ? (
            <p className="text-[11px] text-[#65736C]">{row.locationDetail}</p>
          ) : null}
        </div>
      ),
    },
    {
      key: 'quantityOnHand',
      header: 'On Hand',
      align: 'right',
      numeric: true,
      render: (row) => (
        <span className="font-semibold text-[#202B27] whitespace-nowrap">
          {formatOptionalQuantity(row.quantityOnHand, MASS_UNIT_LABELS[row.unit])}
        </span>
      ),
    },
    {
      key: 'receiptDate',
      header: 'Receipt / Ref',
      render: (row) => (
        <div className="text-xs">
          <p className="font-[family-name:var(--font-mono)] text-[#202B27] tabular-nums">
            {row.receiptDate}
          </p>
          <p className="text-[11px] text-[#65736C]">
            {row.supplierOrReference || 'No supplier ref'}
          </p>
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Stock & Evidence',
      render: (row) => {
        const meta = STOCK_STATUS_META[row.stockStatus] ?? STOCK_STATUS_META.healthy;
        return (
          <div className="flex items-center gap-2 whitespace-nowrap">
            <span className={`inline-flex items-center gap-1.5 text-xs font-semibold ${meta.textClass}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${meta.dotClass}`} aria-hidden="true" />
              {STOCK_STATUS_LABELS[row.stockStatus]}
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
        <div className="inline-flex items-center justify-end gap-2 whitespace-nowrap">
          <button
            type="button"
            onClick={() => setInspectingItem(row)}
            className="text-xs font-semibold text-[#174B3A] hover:underline"
          >
            Details
          </button>
          <button
            type="button"
            onClick={() => {
              setPreselectedItem(row);
              setActionType('transfer');
            }}
            className="text-xs font-medium text-[#65736C] hover:text-[#202B27] hover:underline"
          >
            Transfer
          </button>
        </div>
      ),
    },
  ];

  const movementColumns: DataTableColumn<InventoryMovement>[] = [
    {
      key: 'date',
      header: 'Date',
      numeric: true,
      render: (row) => <span className="whitespace-nowrap">{row.date}</span>,
    },
    {
      key: 'movementType',
      header: 'Movement',
      render: (row) => (
        <span className="text-xs font-semibold capitalize text-[#174B3A] whitespace-nowrap">
          {row.movementType}
        </span>
      ),
    },
    {
      key: 'materialName',
      header: 'Material',
      render: (row) => (
        <div>
          <p className="text-xs font-semibold text-[#202B27]">{row.materialName}</p>
          {row.reason ? (
            <p className="text-[11px] text-[#65736C]">{row.reason}</p>
          ) : null}
        </div>
      ),
    },
    {
      key: 'route',
      header: 'Location Flow',
      render: (row) => (
        <span className="text-xs text-[#65736C] whitespace-nowrap">
          {row.originLocation && row.destinationLocation
            ? `${STORAGE_LOCATION_LABELS[row.originLocation]} → ${STORAGE_LOCATION_LABELS[row.destinationLocation]}`
            : row.destinationLocation
              ? `Into ${STORAGE_LOCATION_LABELS[row.destinationLocation]}`
              : row.originLocation
                ? `From ${STORAGE_LOCATION_LABELS[row.originLocation]}`
                : '—'}
        </span>
      ),
    },
    {
      key: 'quantity',
      header: 'Quantity',
      align: 'right',
      numeric: true,
      render: (row) => (
        <span className="font-semibold text-[#202B27] whitespace-nowrap">
          {formatOptionalQuantity(row.quantity, MASS_UNIT_LABELS[row.unit])}
        </span>
      ),
    },
    {
      key: 'reference',
      header: 'Reference & Evidence',
      render: (row) => (
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="font-[family-name:var(--font-mono)] text-xs text-[#65736C]">
            {row.reference}
          </span>
          <OperationalEvidenceBadge status={row.evidenceStatus} />
        </div>
      ),
    },
  ];

  const spoilageColumns: DataTableColumn<SpoilageRecord>[] = [
    {
      key: 'dateIdentified',
      header: 'Identified',
      numeric: true,
      render: (row) => (
        <span className="whitespace-nowrap">{row.dateIdentified}</span>
      ),
    },
    {
      key: 'affectedMaterial',
      header: 'Material & Location',
      render: (row) => (
        <div>
          <p className="text-xs font-semibold text-[#202B27]">
            {row.affectedMaterial}
          </p>
          <p className="text-[11px] text-[#65736C]">
            {STORAGE_LOCATION_LABELS[row.location]}
          </p>
        </div>
      ),
    },
    {
      key: 'lossCategory',
      header: 'Loss Category',
      render: (row) => {
        const meta = LOSS_CATEGORY_META[row.lossCategory];
        return (
          <span
            className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium whitespace-nowrap ${meta.toneClass}`}
          >
            {meta.label}
          </span>
        );
      },
    },
    {
      key: 'quantitySpoiled',
      header: 'Spoiled Qty',
      align: 'right',
      numeric: true,
      render: (row) => (
        <span className="font-semibold text-[#8F3824] whitespace-nowrap">
          {formatOptionalQuantity(row.quantitySpoiled, MASS_UNIT_LABELS[row.unit])}
        </span>
      ),
    },
    {
      key: 'cause',
      header: 'Cause & Notes',
      render: (row) => (
        <div className="max-w-xs text-xs">
          <p className="font-medium text-[#202B27]">
            {SPOILAGE_CAUSE_LABELS[row.cause]}
          </p>
          {row.causeDetail ? (
            <p className="text-[11px] text-[#65736C]">{row.causeDetail}</p>
          ) : null}
        </div>
      ),
    },
    {
      key: 'evidence',
      header: 'Evidence',
      render: (row) => (
        <div className="flex flex-wrap items-center gap-1.5">
          <OperationalEvidenceBadge status={row.evidenceStatus} />
          {row.evidenceReference ? (
            <span className="font-[family-name:var(--font-mono)] text-[11px] text-[#65736C]">
              {row.evidenceReference}
            </span>
          ) : null}
        </div>
      ),
    },
  ];

  const activeTotal =
    activeTab === 'stock'
      ? filteredStock.length
      : activeTab === 'movements'
        ? filteredMovements.length
        : filteredSpoilage.length;

  const pagedStock = filteredStock.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE,
  );
  const pagedMovements = filteredMovements.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE,
  );
  const pagedSpoilage = filteredSpoilage.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE,
  );

  const hasAnyInventoryData =
    snapshot.inventoryItems.length > 0 ||
    snapshot.inventoryMovements.length > 0 ||
    snapshot.spoilageRecords.length > 0;

  return (
    <div className="space-y-6">
      <PageHeader
        kicker="Workspace · Storage, Movements & Losses"
        title="Inventory & Spoilage"
        description="Track stock across Cold room, Yard, Dry warehouse, and other locations—keeping internal transfers, consumption, adjustments, and spoilage write-offs cleanly separated."
        metaItems={[
          'Module /app/inventory',
          `${snapshot.inventoryItems.length} stock lot(s)`,
          `${snapshot.spoilageRecords.length} spoilage log(s)`,
        ]}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setCsvOpen(true)}
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#DDE3DD] bg-white px-3.5 text-xs font-semibold text-[#174B3A] transition-colors hover:border-[#347C65] hover:bg-[#E9EFE8] whitespace-nowrap"
            >
              <FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
              <span>Import CSV</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setPreselectedItem(null);
                setSpoilageOpen(true);
              }}
              className="inline-flex h-10 items-center gap-2 rounded-xl border border-[#C96C55]/45 bg-[#FBF0ED] px-3.5 text-xs font-semibold text-[#8F3824] transition-colors hover:bg-[#F7DDD6] whitespace-nowrap"
            >
              <AlertTriangle className="h-4 w-4" aria-hidden="true" />
              <span>Record Spoilage</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setPreselectedItem(null);
                setActionType('receipt');
              }}
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#174B3A] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#347C65] whitespace-nowrap"
            >
              <PackagePlus className="h-4 w-4" aria-hidden="true" />
              <span>Receive Stock</span>
            </button>
          </div>
        }
      />

      <WorkspaceModeToolbar
        mode={snapshot.mode}
        onChangeMode={handleModeChange}
        onResetDemo={() => service.resetDemoDataset()}
        lastDemoActionNotice={snapshot.lastDemoActionNotice}
        contextLabel="Inventory & Spoilage Ledger"
        moduleGuidance="What belongs here: stock receipts, internal transfers between storage locations, production consumption, adjustments, and spoilage or quality write-offs. Why it matters: keeps storage spoilage separate from transfers and factory waste so cold-storage upgrades are appraised fairly. Next: changes update Overview readiness in local memory; backend valuation and spoilage rates remain pending."
      />

      {!hasAnyInventoryData ? (
        <Card className="space-y-4 p-5 sm:p-6">
          <EmptyState
            icon={Boxes}
            visualSrc="/src/assets/images/resource_balance_object_1796031329468.jpg"
            visualAlt="Warehouse storage balance sculptural reference"
            title="No inventory lots or spoilage logs recorded yet"
            description="Receive your first raw produce or packaging lot, upload a stock CSV, or load sample Nigerian SME records to test transfers between Cold room and Yard without double-counting."
            actionLabel="Receive First Stock Lot"
            onAction={() => {
              setPreselectedItem(null);
              setActionType('receipt');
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
              Import inventory from CSV
            </button>
          </div>
        </Card>
      ) : (
        <>
          {/* Quick Movement Workflow Bar + Location Strip */}
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div
              className="inline-flex flex-wrap gap-1 rounded-xl border border-[#DDE3DD] bg-white p-1"
              role="tablist"
              aria-label="Inventory workspace views"
            >
              {[
                {
                  id: 'stock' as const,
                  label: `Current Stock (${snapshot.inventoryItems.length})`,
                },
                {
                  id: 'movements' as const,
                  label: `Movements Ledger (${snapshot.inventoryMovements.length})`,
                },
                {
                  id: 'spoilage' as const,
                  label: `Spoilage & Losses (${snapshot.spoilageRecords.length})`,
                },
              ].map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#174B3A] text-white'
                        : 'text-[#65736C] hover:text-[#202B27]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setPreselectedItem(null);
                  setActionType('transfer');
                }}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[#DDE3DD] bg-white px-3 text-xs font-semibold text-[#174B3A] hover:border-[#347C65] hover:bg-[#E9EFE8] whitespace-nowrap"
              >
                <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Transfer Stock</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setPreselectedItem(null);
                  setActionType('consumption');
                }}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[#DDE3DD] bg-white px-3 text-xs font-semibold text-[#202B27] hover:border-[#347C65] hover:bg-[#E9EFE8] whitespace-nowrap"
              >
                <PackageMinus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Record Consumption</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setPreselectedItem(null);
                  setActionType('adjustment');
                }}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-[#DDE3DD] bg-white px-3 text-xs font-semibold text-[#202B27] hover:border-[#347C65] hover:bg-[#E9EFE8] whitespace-nowrap"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Adjust Stock</span>
              </button>
            </div>
          </div>

          {activeTab === 'spoilage' ? (
            <AlertBanner
              tone="info"
              title="Material loss categories are never merged into one generic waste figure"
            >
              Inventory spoilage, production process loss, quality rejections,
              unavoidable by-products (such as peels and bran), and unexplained
              material differences stay separate so upgrades like cold storage are
              evaluated fairly.
            </AlertBanner>
          ) : null}

          <Card className="overflow-hidden">
            <div className="flex flex-col gap-3 border-b border-[#DDE3DD] p-4 sm:p-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="relative flex-1 lg:max-w-sm">
                <label htmlFor="inv-search" className="sr-only">
                  Search inventory records
                </label>
                <Search
                  className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#65736C]"
                  aria-hidden="true"
                />
                <TextInput
                  id="inv-search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search material, reference, or storage note..."
                  className="pl-9"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="inv-loc-filter"
                    className="mb-1 block text-[11px] font-semibold text-[#65736C]"
                  >
                    Storage location
                  </label>
                  <SelectInput
                    id="inv-loc-filter"
                    value={locationFilter}
                    onChange={(e) => setLocationFilter(e.target.value)}
                    options={[
                      { value: 'all', label: 'All storage locations' },
                      { value: 'cold_room', label: 'Cold room' },
                      { value: 'yard', label: 'Yard' },
                      { value: 'dry_warehouse', label: 'Dry warehouse' },
                      { value: 'dispatch_bay', label: 'Dispatch bay' },
                      { value: 'other', label: 'Other storage location' },
                    ]}
                  />
                </div>

                {activeTab === 'stock' ? (
                  <div>
                    <label
                      htmlFor="inv-cat-filter"
                      className="mb-1 block text-[11px] font-semibold text-[#65736C]"
                    >
                      Material category
                    </label>
                    <SelectInput
                      id="inv-cat-filter"
                      value={categoryFilter}
                      onChange={(e) => setCategoryFilter(e.target.value)}
                      options={[
                        { value: 'all', label: 'All categories' },
                        ...Object.entries(MATERIAL_CATEGORY_LABELS).map(
                          ([value, label]) => ({ value, label }),
                        ),
                      ]}
                    />
                  </div>
                ) : null}
              </div>
            </div>

            {activeTab === 'stock' ? (
              <DataTable
                caption="Current inventory lots"
                columns={stockColumns}
                rows={pagedStock}
                getRowKey={(row) => row.id}
                emptyMessage="No stock items match your filters"
                emptyDetail="Adjust your storage location or category filter to view available materials."
              />
            ) : null}

            {activeTab === 'movements' ? (
              <DataTable
                caption="Inventory movements history"
                columns={movementColumns}
                rows={pagedMovements}
                getRowKey={(row) => row.id}
                emptyMessage="No inventory movements match your filters"
                emptyDetail="Every receipt, internal transfer, consumption, adjustment, and spoilage write-off is preserved chronologically."
              />
            ) : null}

            {activeTab === 'spoilage' ? (
              <DataTable
                caption="Spoilage and rejection records"
                columns={spoilageColumns}
                rows={pagedSpoilage}
                getRowKey={(row) => row.id}
                emptyMessage="No spoilage records match your filters"
                emptyDetail="Record storage spoilage using the Record Spoilage button above."
              />
            ) : null}

            <TablePagination
              page={page}
              pageSize={PAGE_SIZE}
              totalItems={activeTotal}
              onPageChange={setPage}
            />
          </Card>

          {/* 5 Canonical Loss Categories Guide on Spoilage Tab */}
          {activeTab === 'spoilage' ? (
            <Card className="p-5 sm:p-6">
              <h2 className="text-sm font-semibold text-[#202B27]">
                How Root Score separates material losses &amp; variances
              </h2>
              <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                {Object.entries(LOSS_CATEGORY_META).map(([key, meta]) => (
                  <div
                    key={key}
                    className="rounded-lg border border-[#DDE3DD] bg-[#F7F6F0]/60 p-3.5 text-xs"
                  >
                    <p className="font-semibold text-[#202B27]">{meta.label}</p>
                    <p className="mt-1 leading-relaxed text-[#65736C]">
                      {meta.description}
                    </p>
                  </div>
                ))}
              </div>
            </Card>
          ) : null}
        </>
      )}

      <InventoryActionModal
        actionType={actionType}
        items={snapshot.inventoryItems}
        preselectedItem={preselectedItem}
        onClose={() => {
          setActionType(null);
          setPreselectedItem(null);
        }}
        onSubmit={(payload) => service.executeInventoryAction(payload)}
      />

      <SpoilageRecordModal
        open={spoilageOpen}
        items={snapshot.inventoryItems}
        preselectedItem={preselectedItem}
        onClose={() => {
          setSpoilageOpen(false);
          setPreselectedItem(null);
        }}
        onSubmit={(payload) => service.executeInventoryAction(payload)}
      />

      <InventoryItemDrawer
        item={inspectingItem}
        movements={snapshot.inventoryMovements}
        onClose={() => setInspectingItem(null)}
        onStartAction={(action, item) => {
          setPreselectedItem(item);
          setActionType(action);
        }}
        onStartSpoilage={(item) => {
          setPreselectedItem(item);
          setSpoilageOpen(true);
        }}
      />

      <CsvImportModal
        open={csvOpen}
        defaultDataset="inventory"
        service={service}
        onClose={() => setCsvOpen(false)}
      />
    </div>
  );
}
