import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeftRight,
  Boxes,
  CheckCircle2,
  Clock,
  FileSpreadsheet,
  Maximize2,
  PackageMinus,
  PackagePlus,
  Search,
  SlidersHorizontal,
} from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import storageBackdrop from '../assets/images/editorial_storage_warehouse_1796001731320.jpg';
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
import { Button } from '../components/ui/Button';
import { Card, MetricCard } from '../components/ui/Card';
import { VisualisationCard } from '../components/ui/ChartFrame';
import { DataTable, type DataTableColumn } from '../components/ui/DataTable';
import { EmptyState } from '../components/ui/EmptyState';
import { SelectInput, TextInput } from '../components/ui/FormElements';
import { ComparisonBarChart } from '../components/ui/InteractiveCharts';
import { AnimatedTabPanel } from '../components/ui/MotionPrimitives';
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
  { textClass: string; badgeClass: string; Icon: typeof CheckCircle2 }
> = {
  healthy: {
    textClass: 'text-[#174B3A]',
    badgeClass: 'bg-[#E9EFE8] border-[#C5D5CA] text-[#174B3A]',
    Icon: CheckCircle2,
  },
  low_stock: {
    textClass: 'text-[#6E4B0A]',
    badgeClass: 'bg-[#FDF7EA] border-[#E9D3A3] text-[#6E4B0A]',
    Icon: Clock,
  },
  ageing_risk: {
    textClass: 'text-[#8F3824]',
    badgeClass: 'bg-[#FBF0ED] border-[#E9C2B8] text-[#8F3824]',
    Icon: AlertTriangle,
  },
  quarantined: {
    textClass: 'text-[#8F3824]',
    badgeClass: 'bg-[#FBF0ED] border-[#E9C2B8] text-[#8F3824]',
    Icon: AlertTriangle,
  },
  empty: {
    textClass: 'text-[#4A5851]',
    badgeClass: 'bg-[#F7F6F0] border-[#DDE3DD] text-[#4A5851]',
    Icon: Boxes,
  },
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

  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [actionType, setActionType] = useState<InventoryActionKind>(null);
  const [preselectedItem, setPreselectedItem] = useState<InventoryItem | null>(null);
  const [spoilageOpen, setSpoilageOpen] = useState(false);
  const [drawerItem, setDrawerItem] = useState<InventoryItem | null>(null);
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
    setSelectedItemId(null);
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

  // Master-detail selected stock lot
  const selectedStockItem = useMemo(() => {
    if (filteredStock.length === 0) return null;
    return (
      filteredStock.find((item) => item.id === selectedItemId) ??
      pagedStock[0] ??
      filteredStock[0]
    );
  }, [filteredStock, pagedStock, selectedItemId]);

  const selectedItemMovements = useMemo(() => {
    if (!selectedStockItem) return [];
    return snapshot.inventoryMovements.filter(
      (m) =>
        m.inventoryItemId === selectedStockItem.id ||
        m.materialName === selectedStockItem.materialName,
    );
  }, [snapshot.inventoryMovements, selectedStockItem]);

  const selectedItemSpoilage = useMemo(() => {
    if (!selectedStockItem) return [];
    return snapshot.spoilageRecords.filter(
      (s) =>
        s.inventoryItemId === selectedStockItem.id ||
        s.affectedMaterial === selectedStockItem.materialName,
    );
  }, [snapshot.spoilageRecords, selectedStockItem]);

  const stockColumns: DataTableColumn<InventoryItem>[] = [
    {
      key: 'material',
      header: 'Material & Category',
      render: (row) => (
        <div className="min-w-[165px]">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedItemId(row.id);
            }}
            className="text-left text-xs font-semibold text-[#174B3A] hover:underline"
          >
            {row.materialName}
          </button>
          <p className="mt-0.5 text-xs text-[#4A5851]">
            {MATERIAL_CATEGORY_LABELS[row.category]}
          </p>
        </div>
      ),
    },
    {
      key: 'location',
      header: 'Storage Room',
      render: (row) => (
        <div>
          <span className="text-xs font-medium text-[#202B27]">
            {STORAGE_LOCATION_LABELS[row.location]}
          </span>
          {row.locationDetail ? (
            <p className="text-xs text-[#4A5851]">{row.locationDetail}</p>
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
      key: 'status',
      header: 'Condition',
      render: (row) => {
        const meta = STOCK_STATUS_META[row.stockStatus] ?? STOCK_STATUS_META.healthy;
        const StatusIcon = meta.Icon;
        return (
          <span className={`inline-flex items-center gap-1.5 text-xs font-semibold whitespace-nowrap ${meta.textClass}`}>
            <StatusIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{STOCK_STATUS_LABELS[row.stockStatus]}</span>
          </span>
        );
      },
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
            <p className="text-xs text-[#4A5851]">{row.reason}</p>
          ) : null}
        </div>
      ),
    },
    {
      key: 'route',
      header: 'Location Flow',
      render: (row) => (
        <span className="text-xs text-[#4A5851] whitespace-nowrap">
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
          <span className="font-[family-name:var(--font-mono)] text-xs text-[#4A5851]">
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
          <p className="text-xs text-[#4A5851]">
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
            className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium whitespace-nowrap ${meta.toneClass}`}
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
            <p className="text-xs text-[#4A5851]">{row.causeDetail}</p>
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
            <span className="font-[family-name:var(--font-mono)] text-xs text-[#4A5851]">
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

  const hasAnyInventoryData =
    snapshot.inventoryItems.length > 0 ||
    snapshot.inventoryMovements.length > 0 ||
    snapshot.spoilageRecords.length > 0;

  const atRiskStockCount = snapshot.inventoryItems.filter(
    (i) => i.stockStatus === 'ageing_risk' || i.stockStatus === 'quarantined' || i.stockStatus === 'low_stock',
  ).length;

  return (
    <div className="space-y-6">
      <PageHeader
        kicker="Workspace · Storage, Movements & Losses"
        title="Inventory & Spoilage"
        description="What stock do I have, and what is being lost? Track stock lots across Cold room, Yard, and Dry warehouse—keeping normal stock transfers cleanly separate from spoilage write-offs."
        metaItems={[
          `${snapshot.inventoryItems.length} stock ${snapshot.inventoryItems.length === 1 ? 'lot' : 'lots'}`,
          `${snapshot.inventoryMovements.length} ${snapshot.inventoryMovements.length === 1 ? 'movement' : 'movements'}`,
          `${snapshot.spoilageRecords.length} spoilage ${snapshot.spoilageRecords.length === 1 ? 'record' : 'records'}`,
        ]}
        visualSrc={storageBackdrop}
        visualAlt="Dry warehouse and packaged grain sacks"
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="secondary" size="md" onClick={() => setCsvOpen(true)}>
              <FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
              <span>Import CSV</span>
            </Button>
            <Button
              variant="danger"
              size="md"
              onClick={() => {
                setPreselectedItem(null);
                setSpoilageOpen(true);
              }}
            >
              <AlertTriangle className="h-4 w-4" aria-hidden="true" />
              <span>Record Spoilage</span>
            </Button>
            <Button
              variant="primary"
              size="md"
              onClick={() => {
                setPreselectedItem(null);
                setActionType('receipt');
              }}
            >
              <PackagePlus className="h-4 w-4" aria-hidden="true" />
              <span>Receive Stock</span>
            </Button>
          </div>
        }
      />

      <WorkspaceModeToolbar
        mode={snapshot.mode}
        onChangeMode={handleModeChange}
        onResetDemo={() => service.resetDemoDataset()}
        lastDemoActionNotice={snapshot.lastDemoActionNotice}
        contextLabel="Inventory & Spoilage Ledger"
        moduleGuidance="Select any stock lot on the Current Stock tab to inspect its storage warnings, chronological movement history, and spoilage records side by side—without mixing internal transfers with losses."
      />

      {!hasAnyInventoryData ? (
        <Card tone="glass" radius="feature" className="space-y-4 p-5 sm:p-6">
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
            secondaryActionLabel="Load sample SME records"
            onSecondaryAction={() => handleModeChange('demo')}
          />
          <div className="flex flex-wrap items-center gap-3 border-t border-[#DDE3DD] pt-4 text-xs">
            <Button variant="secondary" size="sm" onClick={() => setCsvOpen(true)}>
              Import inventory from CSV
            </Button>
          </div>
        </Card>
      ) : (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <MetricCard
              label="Active stock lots"
              value={String(snapshot.inventoryItems.length)}
              valueTone="forest"
              accentColor="forest"
              icon={<Boxes className="h-4 w-4" aria-hidden="true" />}
              context={`${snapshot.inventoryMovements.length} logged ledger movements`}
            />
            <MetricCard
              label="Low stock or ageing watch"
              value={String(atRiskStockCount)}
              valueTone={atRiskStockCount > 0 ? 'harvest' : 'forest'}
              accentColor="harvest"
              icon={<Clock className="h-4 w-4" aria-hidden="true" />}
              context="Lots flagged as low stock, ageing risk, or quarantined"
            />
            <MetricCard
              label="Spoilage & loss incidents"
              value={String(snapshot.spoilageRecords.length)}
              valueTone="terracotta"
              accentColor="terracotta"
              icon={<AlertTriangle className="h-4 w-4" aria-hidden="true" />}
              context="Separated from transfers and normal processing byproducts"
            />
          </div>

          {snapshot.inventoryItems.length > 0 ? (() => {
            const counts = [
              {
                label: 'Healthy lots',
                count: snapshot.inventoryItems.filter((i) => i.stockStatus === 'healthy').length,
                gradient: 'linear-gradient(90deg, #174B3A 0%, #347C65 100%)',
                dot: '#174B3A',
              },
              {
                label: 'Low stock',
                count: snapshot.inventoryItems.filter((i) => i.stockStatus === 'low_stock').length,
                gradient: 'linear-gradient(90deg, #D9A441 0%, #E7BA61 100%)',
                dot: '#D9A441',
              },
              {
                label: 'Ageing / quarantined',
                count: snapshot.inventoryItems.filter(
                  (i) => i.stockStatus === 'ageing_risk' || i.stockStatus === 'quarantined',
                ).length,
                gradient: 'linear-gradient(90deg, #C96C55 0%, #DF8973 100%)',
                dot: '#C96C55',
              },
            ].filter((c) => c.count > 0);

            const total = Math.max(1, snapshot.inventoryItems.length);

            const roomStats = new Map<
              string,
              { id: string; label: string; kgTotal: number; lotCount: number; hasRisk: boolean }
            >();
            snapshot.inventoryItems.forEach((item) => {
              const existing = roomStats.get(item.location);
              const kg = item.unit === 'kg' && item.quantityOnHand !== null ? item.quantityOnHand : 0;
              const risky =
                item.stockStatus === 'ageing_risk' || item.stockStatus === 'quarantined';
              roomStats.set(item.location, {
                id: item.location,
                label: STORAGE_LOCATION_LABELS[item.location],
                kgTotal: (existing?.kgTotal ?? 0) + kg,
                lotCount: (existing?.lotCount ?? 0) + 1,
                hasRisk: Boolean(existing?.hasRisk || risky),
              });
            });

            const roomBars = Array.from(roomStats.values())
              .sort((a, b) => b.kgTotal - a.kgTotal || b.lotCount - a.lotCount)
              .map((room) => ({
                id: room.id,
                label: room.label,
                sublabel: `${room.lotCount} ${room.lotCount === 1 ? 'lot' : 'lots'}`,
                value: room.kgTotal > 0 ? room.kgTotal : room.lotCount,
                displayValue:
                  room.kgTotal > 0
                    ? `${room.kgTotal.toLocaleString('en-NG')} kg`
                    : `${room.lotCount} ${room.lotCount === 1 ? 'lot' : 'lots'}`,
                color: room.hasRisk ? '#C96C55' : '#174B3A',
              }));

            return (
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                <div className="lg:col-span-6">
                  <VisualisationCard
                    title="Warehouse stock condition overview"
                    description="Live mix of healthy storage lots versus low-stock or ageing watch items across your storage rooms."
                    unitLabel="stock lots"
                    periodLabel={`${snapshot.inventoryItems.length} active`}
                    legend={[
                      { label: 'Healthy', colorHex: '#174B3A' },
                      { label: 'Low stock', colorHex: '#D9A441' },
                      { label: 'Ageing / quarantined', colorHex: '#C96C55' },
                    ]}
                    className="h-full"
                  >
                    <div className="space-y-3">
                      <div className="flex h-4 w-full overflow-hidden rounded-full bg-[#E9EFE8] p-0.5">
                        {counts.map((c) => (
                          <div
                            key={c.label}
                            title={`${c.label}: ${c.count} lots`}
                            style={{
                              width: `${(c.count / total) * 100}%`,
                              background: c.gradient,
                            }}
                            className="h-full border-r border-white/50 first:rounded-l-full last:rounded-r-full last:border-r-0"
                          />
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-4 text-xs text-[#4A5851]">
                        {counts.map((c) => (
                          <span key={c.label} className="inline-flex items-center gap-1.5">
                            <span
                              className="h-2.5 w-2.5 rounded-xs"
                              style={{ backgroundColor: c.dot }}
                              aria-hidden="true"
                            />
                            <span>{c.label}:</span>
                            <span className="font-[family-name:var(--font-mono)] font-semibold text-[#202B27]">
                              {c.count} ({Math.round((c.count / total) * 100)}%)
                            </span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </VisualisationCard>
                </div>

                <div className="lg:col-span-6">
                  <VisualisationCard
                    title="Storage room exposure & capacity split"
                    description="Click a storage room to filter stock lots by Cold room, Yard, or Dry warehouse."
                    unitLabel="kg on hand"
                    periodLabel={`${roomBars.length} rooms`}
                    legend={[
                      { label: 'Healthy room', colorHex: '#174B3A' },
                      { label: 'Contains ageing risk', colorHex: '#C96C55' },
                    ]}
                    className="h-full"
                  >
                    <ComparisonBarChart
                      ariaLabel="Storage room distribution"
                      items={roomBars}
                      selectedId={locationFilter === 'all' ? null : locationFilter}
                      onSelect={(id) =>
                        setLocationFilter((prev) => (prev === id ? 'all' : id))
                      }
                    />
                  </VisualisationCard>
                </div>
              </div>
            );
          })() : null}

          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div
              className="rs-surface-glass inline-flex flex-wrap gap-1 rounded-2xl border p-1.5"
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
                  label: `Normal Movements (${snapshot.inventoryMovements.length})`,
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
                    className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all whitespace-nowrap ${
                      active
                        ? 'bg-[#174B3A] text-white shadow-xs'
                        : 'text-[#4A5851] hover:bg-[#E9EFE8]/60 hover:text-[#174B3A]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setPreselectedItem(selectedStockItem);
                  setActionType('transfer');
                }}
              >
                <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Transfer Stock</span>
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setPreselectedItem(selectedStockItem);
                  setActionType('consumption');
                }}
              >
                <PackageMinus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Record Consumption</span>
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setPreselectedItem(selectedStockItem);
                  setActionType('adjustment');
                }}
              >
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Adjust Stock</span>
              </Button>
            </div>
          </div>

          {activeTab === 'spoilage' ? (
            <AlertBanner
              tone="info"
              title="Normal stock movement and spoilage write-offs are never merged"
            >
              Inventory spoilage, production process loss, quality rejections,
              unavoidable by-products (such as peels and bran), and unexplained
              material differences stay separate so upgrades like cold storage are
              evaluated fairly.
            </AlertBanner>
          ) : null}

          <AnimatedTabPanel activeKey={activeTab}>
            {activeTab === 'stock' ? (
              /* Master-Detail Stock Lot Workspace */
              <div className="grid grid-cols-1 items-start gap-5 xl:grid-cols-12">
                <Card tone="default" radius="feature" className="overflow-hidden xl:col-span-7">
                  <div className="flex flex-col gap-3 border-b border-[#DDE3DD] bg-[#E9EFE8]/35 p-4 sm:p-5">
                    <div className="relative">
                      <label htmlFor="inv-search" className="sr-only">
                        Search inventory records
                      </label>
                      <Search
                        className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#4A5851]"
                        aria-hidden="true"
                      />
                      <TextInput
                        id="inv-search"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search material, supplier ref, or storage note..."
                        className="pl-9"
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="inv-loc-filter"
                          className="mb-1 block text-xs font-semibold text-[#4A5851]"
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

                      <div>
                        <label
                          htmlFor="inv-cat-filter"
                          className="mb-1 block text-xs font-semibold text-[#4A5851]"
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
                    </div>
                  </div>

                  <DataTable
                    caption="Current inventory lots"
                    columns={stockColumns}
                    rows={pagedStock}
                    getRowKey={(row) => row.id}
                    emptyMessage="No stock items match your filters"
                    emptyDetail="Adjust your storage location or category filter to view available materials."
                    onRowClick={(row) => setSelectedItemId(row.id)}
                    isRowSelected={(row) => selectedStockItem?.id === row.id}
                    mobileCardRender={(row) => {
                      const meta = STOCK_STATUS_META[row.stockStatus] ?? STOCK_STATUS_META.healthy;
                      const StatusIcon = meta.Icon;
                      const isSelected = selectedStockItem?.id === row.id;
                      return (
                        <div className="space-y-2.5 text-xs">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="text-sm font-semibold text-[#174B3A]">
                                {row.materialName}
                                {isSelected ? ' · Selected' : ''}
                              </p>
                              <p className="text-[#4A5851]">
                                {STORAGE_LOCATION_LABELS[row.location]}
                                {row.locationDetail ? ` · ${row.locationDetail}` : ''}
                              </p>
                            </div>
                            <span className="font-[family-name:var(--font-mono)] text-sm font-semibold text-[#202B27] tabular-nums">
                              {formatOptionalQuantity(row.quantityOnHand, MASS_UNIT_LABELS[row.unit])}
                            </span>
                          </div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className={`inline-flex items-center gap-1 font-semibold ${meta.textClass}`}>
                              <StatusIcon className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{STOCK_STATUS_LABELS[row.stockStatus]}</span>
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
                    totalItems={activeTotal}
                    onPageChange={setPage}
                  />
                </Card>

                {/* Sticky Selected Stock Lot Detail Panel */}
                <aside
                  aria-label="Selected stock lot inspector"
                  className="xl:col-span-5 xl:sticky xl:top-24"
                >
                  {selectedStockItem ? (
                    (() => {
                      const stMeta =
                        STOCK_STATUS_META[selectedStockItem.stockStatus] ??
                        STOCK_STATUS_META.healthy;
                      const StatusIcon = stMeta.Icon;

                      return (
                        <Card tone="selected" radius="feature" className="overflow-hidden">
                          <div className="border-b border-[#174B3A]/12 bg-[#E9EFE8]/60 px-5 py-4">
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <p className="text-xs font-semibold text-[#347C65]">
                                  {MATERIAL_CATEGORY_LABELS[selectedStockItem.category]} ·{' '}
                                  {STORAGE_LOCATION_LABELS[selectedStockItem.location]}
                                </p>
                                <h2 className="mt-0.5 text-lg font-bold tracking-tight text-[#174B3A]">
                                  {selectedStockItem.materialName}
                                </h2>
                              </div>
                              <button
                                type="button"
                                onClick={() => setDrawerItem(selectedStockItem)}
                                className="inline-flex items-center gap-1 rounded-lg border border-[#174B3A]/15 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#174B3A] hover:bg-[#E9EFE8]"
                              >
                                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Full ledger</span>
                              </button>
                            </div>

                            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                              <span
                                className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs font-semibold ${stMeta.badgeClass}`}
                              >
                                <StatusIcon className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>{STOCK_STATUS_LABELS[selectedStockItem.stockStatus]}</span>
                              </span>
                              <OperationalEvidenceBadge status={selectedStockItem.evidenceStatus} />
                            </div>
                          </div>

                          <div className="space-y-4 p-5">
                            <div className="grid grid-cols-2 gap-2.5">
                              <div className="rounded-xl border border-[#DDE3DD] bg-white p-3">
                                <p className="text-[11px] font-medium text-[#4A5851]">
                                  Quantity on hand
                                </p>
                                <p className="mt-1 font-[family-name:var(--font-mono)] text-lg font-semibold text-[#174B3A] tabular-nums">
                                  {formatOptionalQuantity(
                                    selectedStockItem.quantityOnHand,
                                    MASS_UNIT_LABELS[selectedStockItem.unit],
                                  )}
                                </p>
                              </div>
                              <div className="rounded-xl border border-[#DDE3DD] bg-white p-3">
                                <p className="text-[11px] font-medium text-[#4A5851]">
                                  Receipt / lot date
                                </p>
                                <p className="mt-1 font-[family-name:var(--font-mono)] text-sm font-semibold text-[#202B27] tabular-nums">
                                  {selectedStockItem.receiptDate}
                                </p>
                                <p className="mt-0.5 truncate text-[11px] text-[#4A5851]">
                                  {selectedStockItem.supplierOrReference || 'No supplier ref'}
                                </p>
                              </div>
                            </div>

                            {selectedStockItem.stockStatus === 'ageing_risk' ||
                            selectedStockItem.stockStatus === 'quarantined' ? (
                              <div className="rounded-xl border border-[#E9C2B8] bg-[#FBF0ED] px-3.5 py-2.5 text-xs text-[#8F3824]">
                                <strong>Holding / quality warning:</strong> Prioritize processing or inspect lot condition before further ambient holding losses occur.
                              </div>
                            ) : null}

                            {selectedStockItem.notes ? (
                              <p className="rounded-xl border border-[#DDE3DD] bg-white px-3.5 py-2.5 text-xs leading-relaxed text-[#4A5851]">
                                {selectedStockItem.notes}
                              </p>
                            ) : null}

                            {/* Quick Lot Actions */}
                            <div className="grid grid-cols-2 gap-2">
                              <Button
                                variant="secondary"
                                size="sm"
                                onClick={() => {
                                  setPreselectedItem(selectedStockItem);
                                  setActionType('transfer');
                                }}
                              >
                                <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Transfer</span>
                              </Button>
                              <Button
                                variant="secondary"
                                size="sm"
                                onClick={() => {
                                  setPreselectedItem(selectedStockItem);
                                  setActionType('consumption');
                                }}
                              >
                                <PackageMinus className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Consume</span>
                              </Button>
                              <Button
                                variant="secondary"
                                size="sm"
                                onClick={() => {
                                  setPreselectedItem(selectedStockItem);
                                  setActionType('adjustment');
                                }}
                              >
                                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Adjust</span>
                              </Button>
                              <Button
                                variant="danger"
                                size="sm"
                                onClick={() => {
                                  setPreselectedItem(selectedStockItem);
                                  setSpoilageOpen(true);
                                }}
                              >
                                <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Spoilage</span>
                              </Button>
                            </div>

                            {/* Separated Movement vs Spoilage History */}
                            <div className="space-y-3 border-t border-[#DDE3DD] pt-3.5">
                              <div>
                                <h3 className="text-xs font-semibold text-[#174B3A]">
                                  Normal stock movements ({selectedItemMovements.length})
                                </h3>
                                {selectedItemMovements.length === 0 ? (
                                  <p className="mt-1 text-xs text-[#4A5851]">
                                    No normal receipts, transfers, or consumption logged for this lot.
                                  </p>
                                ) : (
                                  <ul className="mt-1.5 divide-y divide-[#DDE3DD] rounded-xl border border-[#DDE3DD] bg-white">
                                    {selectedItemMovements.slice(0, 4).map((mov) => (
                                      <li key={mov.id} className="px-3.5 py-2 text-xs">
                                        <div className="flex items-center justify-between gap-2">
                                          <span className="font-semibold capitalize text-[#202B27]">
                                            {mov.movementType}
                                          </span>
                                          <span className="font-[family-name:var(--font-mono)] font-semibold text-[#174B3A] tabular-nums">
                                            {formatOptionalQuantity(mov.quantity, MASS_UNIT_LABELS[mov.unit])}
                                          </span>
                                        </div>
                                        <p className="mt-0.5 text-[11px] text-[#4A5851]">
                                          {mov.date} · {mov.reference}
                                        </p>
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </div>

                              <div>
                                <h3 className="text-xs font-semibold text-[#8F3824]">
                                  Spoilage write-offs ({selectedItemSpoilage.length})
                                </h3>
                                {selectedItemSpoilage.length === 0 ? (
                                  <p className="mt-1 text-xs text-[#4A5851]">
                                    No spoilage incidents recorded against this material.
                                  </p>
                                ) : (
                                  <ul className="mt-1.5 space-y-1.5">
                                    {selectedItemSpoilage.slice(0, 3).map((sp) => (
                                      <li
                                        key={sp.id}
                                        className="rounded-xl border border-[#E9C2B8] bg-[#FBF0ED]/70 px-3.5 py-2 text-xs"
                                      >
                                        <div className="flex items-center justify-between gap-2">
                                          <span className="font-semibold text-[#8F3824]">
                                            {SPOILAGE_CAUSE_LABELS[sp.cause]}
                                          </span>
                                          <span className="font-[family-name:var(--font-mono)] font-semibold text-[#8F3824] tabular-nums">
                                            -{formatOptionalQuantity(sp.quantitySpoiled, MASS_UNIT_LABELS[sp.unit])}
                                          </span>
                                        </div>
                                        <p className="mt-0.5 text-[11px] text-[#4A5851]">
                                          {sp.dateIdentified} · {STORAGE_LOCATION_LABELS[sp.location]}
                                        </p>
                                      </li>
                                    ))}
                                  </ul>
                                )}
                              </div>
                            </div>
                          </div>
                        </Card>
                      );
                    })()
                  ) : (
                    <Card tone="warm" radius="feature" className="p-6 text-center text-xs text-[#4A5851]">
                      Select any stock lot to view its location, holding status, movement history, and spoilage records.
                    </Card>
                  )}
                </aside>
              </div>
            ) : (
              <Card tone="default" radius="feature" className="overflow-hidden">
                <div className="flex flex-col gap-3 border-b border-[#DDE3DD] bg-[#E9EFE8]/35 p-4 sm:p-5 lg:flex-row lg:items-end lg:justify-between">
                  <div className="relative flex-1 lg:max-w-sm">
                    <label htmlFor="inv-search-sub" className="sr-only">
                      Search inventory records
                    </label>
                    <Search
                      className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#4A5851]"
                      aria-hidden="true"
                    />
                    <TextInput
                      id="inv-search-sub"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Search material, reference, or note..."
                      className="pl-9"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="inv-loc-filter-sub"
                      className="mb-1 block text-xs font-semibold text-[#4A5851]"
                    >
                      Storage location
                    </label>
                    <SelectInput
                      id="inv-loc-filter-sub"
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
                </div>

                {activeTab === 'movements' ? (
                  <DataTable
                    caption="Inventory movements history"
                    columns={movementColumns}
                    rows={pagedMovements}
                    getRowKey={(row) => row.id}
                    emptyMessage="No inventory movements match your filters"
                    emptyDetail="Every receipt, internal transfer, consumption, and adjustment is preserved chronologically."
                    mobileCardRender={(row) => (
                      <div className="space-y-2 text-xs">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold capitalize text-[#174B3A]">
                            {row.movementType}
                          </span>
                          <span className="font-[family-name:var(--font-mono)] text-[#4A5851]">
                            {row.date}
                          </span>
                        </div>
                        <p className="text-sm font-semibold text-[#202B27]">{row.materialName}</p>
                        <div className="flex items-center justify-between gap-2 font-[family-name:var(--font-mono)]">
                          <span className="text-[#4A5851]">{row.reference}</span>
                          <span className="font-semibold text-[#202B27] tabular-nums">
                            {formatOptionalQuantity(row.quantity, MASS_UNIT_LABELS[row.unit])}
                          </span>
                        </div>
                      </div>
                    )}
                  />
                ) : (
                  <DataTable
                    caption="Spoilage and rejection records"
                    columns={spoilageColumns}
                    rows={pagedSpoilage}
                    getRowKey={(row) => row.id}
                    emptyMessage="No spoilage records match your filters"
                    emptyDetail="Record storage spoilage using the Record Spoilage button above."
                    mobileCardRender={(row) => (
                      <div className="space-y-2 text-xs">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-sm font-semibold text-[#202B27]">{row.affectedMaterial}</p>
                            <p className="text-[#4A5851]">{STORAGE_LOCATION_LABELS[row.location]}</p>
                          </div>
                          <span className="font-[family-name:var(--font-mono)] font-semibold text-[#8F3824] tabular-nums">
                            {formatOptionalQuantity(row.quantitySpoiled, MASS_UNIT_LABELS[row.unit])}
                          </span>
                        </div>
                        <p className="text-[#202B27]">{SPOILAGE_CAUSE_LABELS[row.cause]}</p>
                        <div className="flex items-center justify-between gap-2">
                          <OperationalEvidenceBadge status={row.evidenceStatus} />
                          <span className="font-[family-name:var(--font-mono)] text-[#4A5851]">
                            {row.dateIdentified}
                          </span>
                        </div>
                      </div>
                    )}
                  />
                )}

                <TablePagination
                  page={page}
                  pageSize={PAGE_SIZE}
                  totalItems={activeTotal}
                  onPageChange={setPage}
                />
              </Card>
            )}
          </AnimatedTabPanel>

          {activeTab === 'spoilage' ? (
            <Card tone="warm" radius="feature" className="p-5 sm:p-6">
              <h2 className="text-sm font-semibold text-[#174B3A]">
                How Root Score separates material losses &amp; variances
              </h2>
              <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                {Object.entries(LOSS_CATEGORY_META).map(([key, meta]) => (
                  <div
                    key={key}
                    className="rounded-xl border border-[#DDE3DD] bg-white/85 p-4 text-xs"
                  >
                    <p className="font-semibold text-[#202B27]">{meta.label}</p>
                    <p className="mt-1 leading-relaxed text-[#4A5851]">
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
        item={drawerItem}
        movements={snapshot.inventoryMovements}
        onClose={() => setDrawerItem(null)}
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
