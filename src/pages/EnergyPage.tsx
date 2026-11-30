import { useEffect, useMemo, useState } from 'react';
import { FileSpreadsheet, PlusCircle, Search, Zap } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { CsvImportModal } from '../components/operational/CsvImportModal';
import { EnergyRecordModal } from '../components/operational/EnergyRecordModal';
import {
  OperationalEvidenceBadge,
  TablePagination,
  WorkspaceModeToolbar,
} from '../components/operational/OperationalUiPrimitives';
import { Card } from '../components/ui/Card';
import { DataTable, type DataTableColumn } from '../components/ui/DataTable';
import { EmptyState } from '../components/ui/EmptyState';
import { SelectInput, TextInput } from '../components/ui/FormElements';
import { PageHeader } from '../components/ui/PageHeader';
import { useOperationalWorkspace } from '../services/operationalMockService';
import type { EnergyRecord } from '../types/operational';
import {
  ENERGY_CARRIER_META,
  ENERGY_UNIT_LABELS,
  OPERATIONAL_STAGE_LABELS,
  formatNgnAmount,
  formatOptionalQuantity,
  summarizeEnergyByUnit,
} from '../utils/operationalValidation';

const PAGE_SIZE = 6;

export function EnergyPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const isDemoQuery = searchParams.get('mode') === 'demo';
  const { snapshot, service } = useOperationalWorkspace(isDemoQuery);

  const [search, setSearch] = useState('');
  const [carrierFilter, setCarrierFilter] = useState('all');
  const [stageFilter, setStageFilter] = useState('all');
  const [page, setPage] = useState(1);

  const [addModalOpen, setAddModalOpen] = useState(false);
  const [csvOpen, setCsvOpen] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  useEffect(() => {
    if (searchParams.get('import') === 'csv') {
      setCsvOpen(true);
    }
  }, [searchParams]);

  useEffect(() => {
    setPage(1);
  }, [search, carrierFilter, stageFilter, snapshot.mode]);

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

  const filteredRecords = useMemo(() => {
    const q = search.trim().toLowerCase();
    return snapshot.energyRecords.filter((rec) => {
      if (carrierFilter !== 'all' && rec.carrier !== carrierFilter) return false;
      if (stageFilter !== 'all' && rec.operationalStage !== stageFilter)
        return false;
      if (q) {
        const hay = `${ENERGY_CARRIER_META[rec.carrier].label} ${rec.carrierCustomLabel ?? ''} ${rec.meterOrReference ?? ''} ${rec.evidenceReference ?? ''} ${rec.notes ?? ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [snapshot.energyRecords, search, carrierFilter, stageFilter]);

  const unitSummaries = useMemo(
    () => summarizeEnergyByUnit(filteredRecords),
    [filteredRecords],
  );

  const pagedRecords = filteredRecords.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE,
  );

  const columns: DataTableColumn<EnergyRecord>[] = [
    {
      key: 'date',
      header: 'Date / Period',
      numeric: true,
      render: (row) => (
        <span className="whitespace-nowrap">{row.reportingPeriodOrDate}</span>
      ),
    },
    {
      key: 'carrier',
      header: 'Energy Source',
      render: (row) => (
        <div>
          <p className="text-xs font-semibold text-[#202B27]">
            {row.carrier === 'other' && row.carrierCustomLabel
              ? row.carrierCustomLabel
              : ENERGY_CARRIER_META[row.carrier].label}
          </p>
          {row.meterOrReference ? (
            <p className="font-[family-name:var(--font-mono)] text-[11px] text-[#65736C]">
              {row.meterOrReference}
            </p>
          ) : null}
        </div>
      ),
    },
    {
      key: 'stage',
      header: 'Operational Stage',
      render: (row) => (
        <span className="text-xs text-[#202B27] whitespace-nowrap">
          {OPERATIONAL_STAGE_LABELS[row.operationalStage]}
        </span>
      ),
    },
    {
      key: 'quantity',
      header: 'Consumed',
      align: 'right',
      numeric: true,
      render: (row) => (
        <span className="font-semibold text-[#174B3A] whitespace-nowrap">
          {formatOptionalQuantity(row.quantity, ENERGY_UNIT_LABELS[row.unit])}
        </span>
      ),
    },
    {
      key: 'cost',
      header: 'Cost',
      align: 'right',
      numeric: true,
      render: (row) => (
        <span className="text-[#202B27] whitespace-nowrap">
          {formatNgnAmount(row.costNgn)}
        </span>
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
    {
      key: 'actions',
      header: 'Actions',
      align: 'right',
      render: (row) =>
        confirmDeleteId === row.id ? (
          <div className="inline-flex items-center gap-2 text-xs">
            <button
              type="button"
              onClick={() => {
                service.deleteEnergyRecord(row.id);
                setConfirmDeleteId(null);
              }}
              className="font-semibold text-[#8F3824] hover:underline"
            >
              Confirm
            </button>
            <button
              type="button"
              onClick={() => setConfirmDeleteId(null)}
              className="text-[#65736C] hover:text-[#202B27]"
            >
              Cancel
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setConfirmDeleteId(row.id)}
            className="text-xs font-medium text-[#65736C] hover:text-[#8F3824] hover:underline"
          >
            Remove
          </button>
        ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        kicker="Workspace · Power & Thermal Fuels"
        title="Energy"
        description="Record grid electricity, generator output, diesel, petrol, and LPG separately by operational stage—without mixing incompatible units."
        metaItems={[
          'Module /app/energy',
          `${snapshot.energyRecords.length} energy record(s)`,
          'Intensity calculated server-side',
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
              onClick={() => setAddModalOpen(true)}
              className="inline-flex h-10 items-center gap-2 rounded-xl bg-[#174B3A] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#347C65] whitespace-nowrap"
            >
              <PlusCircle className="h-4 w-4" aria-hidden="true" />
              <span>Add Energy Record</span>
            </button>
          </div>
        }
      />

      <WorkspaceModeToolbar
        mode={snapshot.mode}
        onChangeMode={handleModeChange}
        onResetDemo={() => service.resetDemoDataset()}
        lastDemoActionNotice={snapshot.lastDemoActionNotice}
        contextLabel="Energy & Fuel Consumption Log"
        moduleGuidance="What belongs here: grid electricity (kWh), generator kWh, diesel/petrol (litres), and dryer LPG (kg) kept strictly in their original units. Why it matters: connects power and fuel bills to output volume without mixing incompatible units. Next: entries update Overview readiness in local memory; backend calorific engines compute kWh-equivalents and energy intensity."
      />

      {snapshot.energyRecords.length === 0 ? (
        <Card className="space-y-4 p-5 sm:p-6">
          <EmptyState
            icon={Zap}
            visualSrc="/src/assets/images/resource_balance_object_1796031329468.jpg"
            visualAlt="Energy and resource metering calibration sculptural reference"
            title="No utility bills or fuel consumption logs entered yet"
            description="Record grid electricity bills (kWh), backup generator diesel (litres), or dryer LPG (kg) by operational stage, import a CSV sheet, or load sample Ogun Valley records."
            actionLabel="Add First Energy Record"
            onAction={() => setAddModalOpen(true)}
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
              Import energy records from CSV
            </button>
          </div>
        </Card>
      ) : (
        <>
          <div className="space-y-3">
            <p className="text-xs leading-relaxed text-[#65736C]">
              <span className="font-semibold text-[#202B27]">
                Quantities stay separated by unit:
              </span>{' '}
              Grid/generator electricity (kWh), liquid fuels (litres), and LPG (kg) are
              never combined in the frontend; backend intelligence computes kWh-equivalents
              and energy intensity per tonne.
            </p>

            {/* Unit-separated summary cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {unitSummaries.map((group) => (
              <Card key={group.unit} className="p-5">
                <p className="text-xs font-medium text-[#65736C]">
                  Logged {ENERGY_UNIT_LABELS[group.unit]} total ({group.recordCount}{' '}
                  record{group.recordCount === 1 ? '' : 's'})
                </p>
                <p className="mt-1.5 font-[family-name:var(--font-mono)] text-2xl font-medium text-[#174B3A] tabular-nums">
                  {group.totalQuantity.toLocaleString('en-NG')}{' '}
                  {ENERGY_UNIT_LABELS[group.unit]}
                </p>
                <p className="mt-1 text-[11px] text-[#65736C]">
                  {group.carriersIncluded.join(', ')}
                  {group.totalCostNgn !== null
                    ? ` · ${formatNgnAmount(group.totalCostNgn)}`
                    : ''}
                </p>
              </Card>
            ))}
            </div>
          </div>

          <Card className="overflow-hidden">
            <div className="flex flex-col gap-3 border-b border-[#DDE3DD] p-4 sm:p-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="relative flex-1 lg:max-w-sm">
                <label htmlFor="eng-search" className="sr-only">
                  Search energy records
                </label>
                <Search
                  className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#65736C]"
                  aria-hidden="true"
                />
                <TextInput
                  id="eng-search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search meter ID, bill ref, or notes..."
                  className="pl-9"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="eng-carrier-filter"
                    className="mb-1 block text-[11px] font-semibold text-[#65736C]"
                  >
                    Energy carrier
                  </label>
                  <SelectInput
                    id="eng-carrier-filter"
                    value={carrierFilter}
                    onChange={(e) => setCarrierFilter(e.target.value)}
                    options={[
                      { value: 'all', label: 'All energy carriers' },
                      ...Object.entries(ENERGY_CARRIER_META).map(
                        ([value, meta]) => ({ value, label: meta.label }),
                      ),
                    ]}
                  />
                </div>
                <div>
                  <label
                    htmlFor="eng-stage-filter"
                    className="mb-1 block text-[11px] font-semibold text-[#65736C]"
                  >
                    Operational stage
                  </label>
                  <SelectInput
                    id="eng-stage-filter"
                    value={stageFilter}
                    onChange={(e) => setStageFilter(e.target.value)}
                    options={[
                      { value: 'all', label: 'All operational stages' },
                      ...Object.entries(OPERATIONAL_STAGE_LABELS).map(
                        ([value, label]) => ({ value, label }),
                      ),
                    ]}
                  />
                </div>
              </div>
            </div>

            <DataTable
              caption="Energy consumption records"
              columns={columns}
              rows={pagedRecords}
              getRowKey={(row) => row.id}
              emptyMessage="No energy records match your filters"
              emptyDetail="Clear search or reset carrier and stage filters to see all logged entries."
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

      <EnergyRecordModal
        open={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        onSave={(payload) => service.createEnergyRecord(payload)}
      />

      <CsvImportModal
        open={csvOpen}
        defaultDataset="energy"
        service={service}
        onClose={() => setCsvOpen(false)}
      />
    </div>
  );
}
