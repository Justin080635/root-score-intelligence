import { useEffect, useMemo, useState } from 'react';
import { FileSpreadsheet, Flame, Fuel, PlusCircle, Search, Zap } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import energyBackdrop from '../assets/images/editorial_energy_solar_1796001731558.jpg';
import { CsvImportModal } from '../components/operational/CsvImportModal';
import { EnergyRecordModal } from '../components/operational/EnergyRecordModal';
import {
  OperationalEvidenceBadge,
  TablePagination,
  WorkspaceModeToolbar,
} from '../components/operational/OperationalUiPrimitives';
import { Button } from '../components/ui/Button';
import { Card, MetricCard } from '../components/ui/Card';
import { VisualisationCard } from '../components/ui/ChartFrame';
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
        <span className="whitespace-nowrap text-[#4A5851]">
          {row.reportingPeriodOrDate}
        </span>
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
            <p className="font-[family-name:var(--font-mono)] text-xs text-[#4A5851]">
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
            <span className="font-[family-name:var(--font-mono)] text-xs text-[#4A5851]">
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
              className="text-[#4A5851] hover:text-[#202B27]"
            >
              Cancel
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setConfirmDeleteId(row.id)}
            className="text-xs font-medium text-[#4A5851] hover:text-[#8F3824] hover:underline"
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
          `${snapshot.energyRecords.length} energy ${snapshot.energyRecords.length === 1 ? 'record' : 'records'}`,
          'Strict unit separation (kWh · litres · kg)',
          'Intensity calculated server-side',
        ]}
        visualSrc={energyBackdrop}
        visualAlt="Solar energy panels powering agricultural processing"
        actions={
          <div className="flex flex-wrap items-center gap-2.5">
            <Button variant="secondary" size="md" onClick={() => setCsvOpen(true)}>
              <FileSpreadsheet className="h-4 w-4" aria-hidden="true" />
              <span>Import CSV</span>
            </Button>
            <Button variant="primary" size="md" onClick={() => setAddModalOpen(true)}>
              <PlusCircle className="h-4 w-4" aria-hidden="true" />
              <span>Add Energy Record</span>
            </Button>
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
        <Card tone="glass" radius="feature" className="space-y-4 p-5 sm:p-6">
          <EmptyState
            icon={Zap}
            visualSrc="/src/assets/images/resource_balance_object_1796031329468.jpg"
            visualAlt="Energy and resource metering calibration sculptural reference"
            title="No utility bills or fuel consumption logs entered yet"
            description="Record grid electricity bills (kWh), backup generator diesel (litres), or dryer LPG (kg) by operational stage, import a CSV sheet, or load sample Ogun Valley records."
            actionLabel="Add First Energy Record"
            onAction={() => setAddModalOpen(true)}
            secondaryActionLabel="Load sample SME records"
            onSecondaryAction={() => handleModeChange('demo')}
          />
          <div className="flex flex-wrap items-center gap-3 border-t border-[#DDE3DD] pt-4 text-xs">
            <Button variant="secondary" size="sm" onClick={() => setCsvOpen(true)}>
              Import energy records from CSV
            </Button>
          </div>
        </Card>
      ) : (
        <>
          <div className="space-y-3">
            <p className="text-xs leading-relaxed text-[#4A5851]">
              <span className="font-semibold text-[#174B3A]">
                Quantities stay separated by unit:
              </span>{' '}
              Grid/generator electricity (kWh), liquid fuels (litres), and LPG (kg) are
              never combined in the frontend; backend intelligence computes kWh-equivalents
              and energy intensity per tonne.
            </p>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {unitSummaries.map((group) => {
                const UnitIcon =
                  group.unit === 'kWh'
                    ? Zap
                    : group.unit === 'litres'
                      ? Fuel
                      : Flame;
                const accentColor =
                  group.unit === 'kWh'
                    ? 'citrus'
                    : group.unit === 'litres'
                      ? 'harvest'
                      : 'forest';

                return (
                  <MetricCard
                    key={group.unit}
                    label={`Logged ${ENERGY_UNIT_LABELS[group.unit]} total (${group.recordCount} record${group.recordCount === 1 ? '' : 's'})`}
                    value={group.totalQuantity.toLocaleString('en-NG')}
                    unit={ENERGY_UNIT_LABELS[group.unit]}
                    accentColor={accentColor}
                    icon={<UnitIcon className="h-4 w-4" aria-hidden="true" />}
                    context={
                      group.totalCostNgn !== null
                        ? `${group.carriersIncluded.join(', ')} · ${formatNgnAmount(group.totalCostNgn)}`
                        : group.carriersIncluded.join(', ')
                    }
                  />
                );
              })}
            </div>
          </div>

          {(() => {
            const costByCarrier = new Map<string, { label: string; cost: number; count: number; color: string; grad: string }>();
            const carrierStyleMap: Record<string, { color: string; grad: string }> = {
              grid_electricity: { color: '#174B3A', grad: 'linear-gradient(90deg, #174B3A 0%, #347C65 100%)' },
              generator_electricity: { color: '#C6D65A', grad: 'linear-gradient(90deg, #8DA032 0%, #C6D65A 100%)' },
              diesel: { color: '#D9A441', grad: 'linear-gradient(90deg, #B47E19 0%, #D9A441 100%)' },
              petrol: { color: '#C96C55', grad: 'linear-gradient(90deg, #B55741 0%, #C96C55 100%)' },
              lpg: { color: '#347C65', grad: 'linear-gradient(90deg, #256852 0%, #529B82 100%)' },
            };

            filteredRecords.forEach((rec) => {
              if (!rec.costNgn || rec.costNgn <= 0) return;
              const label =
                rec.carrier === 'other' && rec.carrierCustomLabel
                  ? rec.carrierCustomLabel
                  : ENERGY_CARRIER_META[rec.carrier].label;
              const existing = costByCarrier.get(rec.carrier);
              const style = carrierStyleMap[rec.carrier] ?? {
                color: '#65736C',
                grad: 'linear-gradient(90deg, #4A5851 0%, #7C8B84 100%)',
              };
              costByCarrier.set(rec.carrier, {
                label,
                cost: (existing?.cost ?? 0) + rec.costNgn,
                count: (existing?.count ?? 0) + 1,
                ...style,
              });
            });

            const rows = Array.from(costByCarrier.values()).sort((a, b) => b.cost - a.cost);
            const totalCost = rows.reduce((s, r) => s + r.cost, 0);
            if (rows.length === 0 || totalCost <= 0) return null;

            return (
              <VisualisationCard
                title="Energy spend by source"
                description="Compares NGN spend across electricity and fuel records without mixing physical kWh, litres, or kg units."
                unitLabel="NGN spend"
                periodLabel={`${filteredRecords.length} ${filteredRecords.length === 1 ? 'record' : 'records'}`}
                legend={rows.map((r) => ({ label: r.label, colorHex: r.color }))}
              >
                <div className="space-y-3">
                  {rows.map((row) => {
                    const sharePct = Math.round((row.cost / totalCost) * 100);
                    return (
                      <div key={row.label} className="space-y-1.5">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <span className="font-semibold text-[#202B27]">
                            {row.label}{' '}
                            <span className="font-normal text-[#4A5851]">
                              ({row.count} {row.count === 1 ? 'entry' : 'entries'})
                            </span>
                          </span>
                          <span className="font-[family-name:var(--font-mono)] font-semibold text-[#174B3A] tabular-nums">
                            {formatNgnAmount(row.cost)} · {sharePct}%
                          </span>
                        </div>
                        <div className="h-3 w-full overflow-hidden rounded-full bg-[#E9EFE8]">
                          <div
                            className="h-full rounded-full transition-[width] duration-300"
                            style={{ width: `${sharePct}%`, background: row.grad }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </VisualisationCard>
            );
          })()}

          <Card tone="default" radius="feature" className="overflow-hidden">
            <div className="flex flex-col gap-3 border-b border-[#DDE3DD] bg-[#E9EFE8]/35 p-4 sm:p-5 lg:flex-row lg:items-end lg:justify-between">
              <div className="relative flex-1 lg:max-w-sm">
                <label htmlFor="eng-search" className="sr-only">
                  Search energy records
                </label>
                <Search
                  className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#4A5851]"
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
                    className="mb-1 block text-xs font-semibold text-[#4A5851]"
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
                    className="mb-1 block text-xs font-semibold text-[#4A5851]"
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
              mobileCardRender={(row) => (
                <div className="space-y-2.5 text-xs">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-[#202B27]">
                        {row.carrier === 'other' && row.carrierCustomLabel
                          ? row.carrierCustomLabel
                          : ENERGY_CARRIER_META[row.carrier].label}
                      </p>
                      <p className="text-[#4A5851]">
                        {OPERATIONAL_STAGE_LABELS[row.operationalStage]}
                      </p>
                    </div>
                    <span className="font-[family-name:var(--font-mono)] text-[#4A5851]">
                      {row.reportingPeriodOrDate}
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-lg bg-[#F7F6F0] p-2.5 font-[family-name:var(--font-mono)] tabular-nums">
                    <span className="font-semibold text-[#174B3A]">
                      {formatOptionalQuantity(row.quantity, ENERGY_UNIT_LABELS[row.unit])}
                    </span>
                    <span className="text-[#202B27]">{formatNgnAmount(row.costNgn)}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <OperationalEvidenceBadge status={row.evidenceStatus} />
                    <button
                      type="button"
                      onClick={() => service.deleteEnergyRecord(row.id)}
                      className="font-medium text-[#8F3824] hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              )}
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
