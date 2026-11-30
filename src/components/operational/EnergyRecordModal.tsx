import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import type {
  EnergyCarrier,
  EnergyRecord,
  EnergyUnit,
  OperationalEvidenceStatus,
  OperationalStage,
} from '../../types/operational';
import {
  ENERGY_CARRIER_META,
  ENERGY_UNIT_LABELS,
  OPERATIONAL_STAGE_LABELS,
  validateEnergyRecordInput,
} from '../../utils/operationalValidation';
import { AlertBanner } from '../ui/AlertBanner';
import { FormField, SelectInput, TextInput } from '../ui/FormElements';
import { AnimatedModalShell } from '../ui/MotionPrimitives';

interface EnergyRecordModalProps {
  open: boolean;
  onClose: () => void;
  onSave: (
    payload: Omit<EnergyRecord, 'id' | 'createdAt' | 'isDemoData'>,
  ) => void;
}

export function EnergyRecordModal({
  open,
  onClose,
  onSave,
}: EnergyRecordModalProps) {
  const [carrier, setCarrier] = useState<EnergyCarrier>('grid_electricity');
  const [carrierCustomLabel, setCarrierCustomLabel] = useState('');
  const [quantityRaw, setQuantityRaw] = useState('');
  const [unit, setUnit] = useState<EnergyUnit>('kWh');
  const [reportingPeriodOrDate, setReportingPeriodOrDate] =
    useState('2026-11-29');
  const [operationalStage, setOperationalStage] =
    useState<OperationalStage>('production');
  const [meterOrReference, setMeterOrReference] = useState('');
  const [costNgnRaw, setCostNgnRaw] = useState('');
  const [evidenceStatus, setEvidenceStatus] =
    useState<OperationalEvidenceStatus>('supported_by_evidence');
  const [evidenceReference, setEvidenceReference] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!open) return;
    setCarrier('grid_electricity');
    setCarrierCustomLabel('');
    setQuantityRaw('');
    setUnit('kWh');
    setReportingPeriodOrDate('2026-11-29');
    setOperationalStage('production');
    setMeterOrReference('');
    setCostNgnRaw('');
    setEvidenceStatus('supported_by_evidence');
    setEvidenceReference('');
    setNotes('');
    setErrors({});
  }, [open]);

  const carrierMeta = ENERGY_CARRIER_META[carrier];

  const handleCarrierChange = (nextCarrier: EnergyCarrier) => {
    setCarrier(nextCarrier);
    const meta = ENERGY_CARRIER_META[nextCarrier];
    if (!meta.allowedUnits.includes(unit)) {
      setUnit(meta.defaultUnit);
    }
    setErrors({});
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateEnergyRecordInput({
      carrier,
      carrierCustomLabel,
      quantityRaw,
      unit,
      reportingPeriodOrDate,
      operationalStage,
      costNgnRaw,
      evidenceStatus,
      evidenceReference,
    });

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onSave({
      carrier,
      carrierCustomLabel:
        carrier === 'other' ? carrierCustomLabel.trim() : undefined,
      quantity: Number(quantityRaw),
      unit,
      reportingPeriodOrDate: reportingPeriodOrDate.trim(),
      operationalStage,
      meterOrReference: meterOrReference.trim() || undefined,
      costNgn: costNgnRaw.trim() ? Number(costNgnRaw) : null,
      evidenceStatus,
      evidenceReference: evidenceReference.trim() || undefined,
      notes: notes.trim() || undefined,
    });
    onClose();
  };

  return (
    <AnimatedModalShell
      open={open}
      onClose={onClose}
      labelledBy="energy-modal-title"
      maxWidthClass="max-w-xl"
    >
      <form
        onSubmit={handleSubmit}
        className="flex min-h-0 flex-1 flex-col"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#DDE3DD] px-5 py-4 sm:px-6">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#347C65]">
              Energy &amp; Fuel Log (Demo Mode)
            </p>
            <h2
              id="energy-modal-title"
              className="mt-0.5 text-base font-semibold text-[#174B3A]"
            >
              Add Energy Consumption Record
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close energy record form"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-[#65736C] hover:bg-[#E9EFE8] hover:text-[#174B3A]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5 sm:px-6">
          <AlertBanner tone="info" title="Units stay bound to each energy carrier">
            {carrierMeta.unitHelp} Never convert or combine kWh and fuel litres
            manually—backend intelligence handles documented calorific factors.
          </AlertBanner>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField id="eng-carrier" label="Energy source *">
              <SelectInput
                id="eng-carrier"
                value={carrier}
                onChange={(e) =>
                  handleCarrierChange(e.target.value as EnergyCarrier)
                }
                options={Object.entries(ENERGY_CARRIER_META).map(
                  ([value, meta]) => ({ value, label: meta.label }),
                )}
              />
            </FormField>

            <FormField id="eng-stage" label="Operational stage *">
              <SelectInput
                id="eng-stage"
                value={operationalStage}
                onChange={(e) =>
                  setOperationalStage(e.target.value as OperationalStage)
                }
                options={Object.entries(OPERATIONAL_STAGE_LABELS).map(
                  ([value, label]) => ({ value, label }),
                )}
              />
            </FormField>
          </div>

          {carrier === 'other' ? (
            <FormField
              id="eng-custom-carrier"
              label="Specify energy carrier *"
              error={errors.carrierCustomLabel}
            >
              <TextInput
                id="eng-custom-carrier"
                value={carrierCustomLabel}
                onChange={(e) => setCarrierCustomLabel(e.target.value)}
                placeholder="e.g. Palm kernel shell biomass"
              />
            </FormField>
          ) : null}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField
              id="eng-qty"
              label="Quantity consumed *"
              error={errors.quantity}
            >
              <TextInput
                id="eng-qty"
                type="number"
                min="0"
                step="any"
                value={quantityRaw}
                onChange={(e) => setQuantityRaw(e.target.value)}
                placeholder="e.g. 420"
              />
            </FormField>

            <FormField id="eng-unit" label="Unit *" error={errors.unit}>
              <SelectInput
                id="eng-unit"
                value={unit}
                onChange={(e) => setUnit(e.target.value as EnergyUnit)}
                options={carrierMeta.allowedUnits.map((u) => ({
                  value: u,
                  label: ENERGY_UNIT_LABELS[u],
                }))}
              />
            </FormField>

            <FormField
              id="eng-date"
              label="Reporting date or period *"
              error={errors.reportingPeriodOrDate}
            >
              <TextInput
                id="eng-date"
                type="date"
                value={reportingPeriodOrDate}
                onChange={(e) => setReportingPeriodOrDate(e.target.value)}
              />
            </FormField>

            <FormField
              id="eng-cost"
              label="Cost in NGN (optional)"
              error={errors.costNgn}
            >
              <TextInput
                id="eng-cost"
                type="number"
                min="0"
                step="any"
                value={costNgnRaw}
                onChange={(e) => setCostNgnRaw(e.target.value)}
                placeholder="e.g. 94500"
              />
            </FormField>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField
              id="eng-meter"
              label="Meter or equipment reference"
              hint="Example: IBEDC-MTR-4401 or 100 kVA Gen #1"
            >
              <TextInput
                id="eng-meter"
                value={meterOrReference}
                onChange={(e) => setMeterOrReference(e.target.value)}
                placeholder="Meter ID or generator unit"
              />
            </FormField>

            <FormField id="eng-evidence" label="Evidence status">
              <SelectInput
                id="eng-evidence"
                value={evidenceStatus}
                onChange={(e) =>
                  setEvidenceStatus(e.target.value as OperationalEvidenceStatus)
                }
                options={[
                  { value: 'supported_by_evidence', label: 'Supported by evidence' },
                  { value: 'recorded', label: 'Recorded' },
                  { value: 'self_reported', label: 'Self-reported' },
                  { value: 'estimated', label: 'Estimated' },
                  { value: 'awaiting_confirmation', label: 'Awaiting confirmation' },
                ]}
              />
            </FormField>
          </div>

          <FormField
            id="eng-ev-ref"
            label="Bill or fuel voucher reference"
            error={errors.evidenceReference}
          >
            <TextInput
              id="eng-ev-ref"
              value={evidenceReference}
              onChange={(e) => setEvidenceReference(e.target.value)}
              placeholder="e.g. IBEDC-NOV-W4 or DIESEL-VCH-221"
            />
          </FormField>

          <FormField id="eng-notes" label="Supporting notes (optional)">
            <TextInput
              id="eng-notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Any grid outage notes or dryer schedule context"
            />
          </FormField>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-[#DDE3DD] bg-[#F7F6F0]/70 px-5 py-3.5 sm:px-6">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 items-center rounded-lg border border-[#DDE3DD] bg-white px-3.5 text-xs font-semibold text-[#202B27] hover:bg-[#E9EFE8]"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="inline-flex h-9 items-center rounded-xl bg-[#174B3A] px-4 text-xs font-semibold text-white hover:bg-[#347C65]"
          >
            Save Demo Energy Record
          </button>
        </div>
      </form>
    </AnimatedModalShell>
  );
}
