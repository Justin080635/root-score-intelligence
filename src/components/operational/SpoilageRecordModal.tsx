import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import type {
  InventoryItem,
  OperationalEvidenceStatus,
  SpoilageCause,
} from '../../types/operational';
import type { InventoryActionPayload } from '../../utils/operationalValidation';
import {
  MASS_UNIT_LABELS,
  SPOILAGE_CAUSE_LABELS,
  STORAGE_LOCATION_LABELS,
} from '../../utils/operationalValidation';
import { AlertBanner } from '../ui/AlertBanner';
import { FormField, SelectInput, TextInput } from '../ui/FormElements';
import { AnimatedModalShell } from '../ui/MotionPrimitives';

interface SpoilageRecordModalProps {
  open: boolean;
  items: InventoryItem[];
  preselectedItem: InventoryItem | null;
  onClose: () => void;
  onSubmit: (
    payload: Omit<InventoryActionPayload, 'isDemoData'>,
  ) => { ok: boolean; error?: string };
}

export function SpoilageRecordModal({
  open,
  items,
  preselectedItem,
  onClose,
  onSubmit,
}: SpoilageRecordModalProps) {
  const [selectedItemId, setSelectedItemId] = useState('');
  const [quantityRaw, setQuantityRaw] = useState('');
  const [dateIdentified, setDateIdentified] = useState('2026-11-29');
  const [lossCategory, setLossCategory] = useState<
    'inventory_spoilage' | 'quality_rejection'
  >('inventory_spoilage');
  const [cause, setCause] = useState<SpoilageCause>('ambient_heat_delay');
  const [reasonDetail, setReasonDetail] = useState('');
  const [evidenceReference, setEvidenceReference] = useState('');
  const [notes, setNotes] = useState('');
  const [evidenceStatus, setEvidenceStatus] =
    useState<OperationalEvidenceStatus>('self_reported');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setErrorMsg(null);
    setQuantityRaw('');
    setDateIdentified('2026-11-29');
    setLossCategory('inventory_spoilage');
    setCause('ambient_heat_delay');
    setReasonDetail('');
    setEvidenceReference('');
    setNotes('');
    setEvidenceStatus('self_reported');

    const first = preselectedItem ?? items[0] ?? null;
    setSelectedItemId(first?.id ?? '');
  }, [open, preselectedItem, items]);

  const selectedItem = items.find((i) => i.id === selectedItemId) ?? null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedItem) {
      setErrorMsg('Receive or select a stock lot before recording spoilage.');
      return;
    }

    const parsedQty = Number(quantityRaw);
    if (!quantityRaw.trim() || !Number.isFinite(parsedQty) || parsedQty <= 0) {
      setErrorMsg('Enter a valid spoiled quantity greater than zero.');
      return;
    }

    if (
      evidenceStatus === 'supported_by_evidence' &&
      !evidenceReference.trim()
    ) {
      setErrorMsg(
        'Enter the disposal slip, inspection photo ID, or rejection ticket reference.',
      );
      return;
    }

    const res = onSubmit({
      actionType: 'spoilage',
      itemId: selectedItem.id,
      materialName: selectedItem.materialName,
      category: selectedItem.category,
      quantity: parsedQty,
      unit: selectedItem.unit,
      originLocation: selectedItem.location,
      date: dateIdentified,
      reference: evidenceReference.trim() || `SPL-${dateIdentified}`,
      reason: reasonDetail.trim() || SPOILAGE_CAUSE_LABELS[cause],
      notes: notes.trim() || undefined,
      evidenceReference: evidenceReference.trim() || undefined,
      evidenceStatus,
      lossCategory,
      spoilageCause: cause,
    });

    if (!res.ok && res.error) {
      setErrorMsg(res.error);
      return;
    }
    onClose();
  };

  return (
    <AnimatedModalShell
      open={open}
      onClose={onClose}
      labelledBy="spoilage-modal-title"
      maxWidthClass="max-w-xl"
    >
      <form
        onSubmit={handleSubmit}
        className="flex min-h-0 flex-1 flex-col"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#DDE3DD] px-5 py-4 sm:px-6">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#8F3824]">
              Storage Loss &amp; Quality Write-Off (Demo Mode)
            </p>
            <h2
              id="spoilage-modal-title"
              className="mt-0.5 text-base font-semibold text-[#174B3A]"
            >
              Record Inventory Spoilage or Rejection
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close spoilage form"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-[#65736C] hover:bg-[#E9EFE8] hover:text-[#174B3A]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5 sm:px-6">
          <AlertBanner
            tone="info"
            title="Storage spoilage is kept distinct from production losses"
          >
            Recording spoilage here reduces on-hand stock at that storage location and
            keeps warehouse losses separate from mid-line production waste and
            unavoidable by-products.
          </AlertBanner>

          <FormField
            id="spl-item"
            label="Affected material & storage location *"
            hint={
              selectedItem
                ? `Location: ${STORAGE_LOCATION_LABELS[selectedItem.location]} · Available: ${selectedItem.quantityOnHand ?? 0} ${MASS_UNIT_LABELS[selectedItem.unit]}`
                : 'No inventory lots available to write off.'
            }
          >
            <SelectInput
              id="spl-item"
              value={selectedItemId}
              onChange={(e) => setSelectedItemId(e.target.value)}
              options={
                items.length > 0
                  ? items.map((item) => ({
                      value: item.id,
                      label: `${item.materialName} — ${STORAGE_LOCATION_LABELS[item.location]} (${item.quantityOnHand ?? 0} ${MASS_UNIT_LABELS[item.unit]})`,
                    }))
                  : [{ value: '', label: 'No stock lots available' }]
              }
            />
          </FormField>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField
              id="spl-qty"
              label={`Quantity spoiled (${selectedItem ? MASS_UNIT_LABELS[selectedItem.unit] : 'kg'}) *`}
            >
              <TextInput
                id="spl-qty"
                type="number"
                min="0"
                step="any"
                value={quantityRaw}
                onChange={(e) => setQuantityRaw(e.target.value)}
                placeholder="e.g. 120"
              />
            </FormField>

            <FormField id="spl-date" label="Date identified *">
              <TextInput
                id="spl-date"
                type="date"
                value={dateIdentified}
                onChange={(e) => setDateIdentified(e.target.value)}
              />
            </FormField>

            <FormField id="spl-cat" label="Loss classification *">
              <SelectInput
                id="spl-cat"
                value={lossCategory}
                onChange={(e) =>
                  setLossCategory(
                    e.target.value as 'inventory_spoilage' | 'quality_rejection',
                  )
                }
                options={[
                  { value: 'inventory_spoilage', label: 'Inventory spoilage' },
                  { value: 'quality_rejection', label: 'Quality rejection' },
                ]}
              />
            </FormField>

            <FormField id="spl-cause" label="Primary cause *">
              <SelectInput
                id="spl-cause"
                value={cause}
                onChange={(e) => setCause(e.target.value as SpoilageCause)}
                options={Object.entries(SPOILAGE_CAUSE_LABELS).map(
                  ([value, label]) => ({ value, label }),
                )}
              />
            </FormField>
          </div>

          <FormField
            id="spl-reason"
            label="Specific observation (optional)"
            hint="Example: Held 4 days in ambient yard during rainstorm."
          >
            <TextInput
              id="spl-reason"
              value={reasonDetail}
              onChange={(e) => setReasonDetail(e.target.value)}
              placeholder="Describe storage condition or rejection reason"
            />
          </FormField>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField
              id="spl-evidence"
              label="Evidence status"
              hint="Supporting documents do not automatically verify a business claim."
            >
              <SelectInput
                id="spl-evidence"
                value={evidenceStatus}
                onChange={(e) =>
                  setEvidenceStatus(e.target.value as OperationalEvidenceStatus)
                }
                options={[
                  { value: 'self_reported', label: 'Self-reported' },
                  { value: 'supported_by_evidence', label: 'Supported by evidence' },
                  { value: 'recorded', label: 'Recorded' },
                  { value: 'estimated', label: 'Estimated' },
                  { value: 'awaiting_confirmation', label: 'Awaiting confirmation' },
                ]}
              />
            </FormField>

            <FormField id="spl-ref" label="Disposal slip or inspection ref">
              <TextInput
                id="spl-ref"
                value={evidenceReference}
                onChange={(e) => setEvidenceReference(e.target.value)}
                placeholder="e.g. SPL-2026-22 or QC-REJ-108"
              />
            </FormField>
          </div>

          <FormField id="spl-notes" label="Disposal / follow-up notes (optional)">
            <TextInput
              id="spl-notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Diverted to livestock feed or discarded"
            />
          </FormField>

          {errorMsg ? (
            <p role="alert" className="text-xs font-medium text-[#8F3824]">
              {errorMsg}
            </p>
          ) : null}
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
            disabled={!selectedItem}
            className="inline-flex h-9 items-center rounded-xl bg-[#8F3824] px-4 text-xs font-semibold text-white hover:bg-[#C96C55] disabled:cursor-not-allowed disabled:opacity-50"
          >
            Record Spoilage (Demo)
          </button>
        </div>
      </form>
    </AnimatedModalShell>
  );
}
