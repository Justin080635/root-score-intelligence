import { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import type {
  InventoryItem,
  MassUnit,
  MaterialCategory,
  OperationalEvidenceStatus,
  StorageLocationId,
} from '../../types/operational';
import type { InventoryActionPayload } from '../../utils/operationalValidation';
import {
  MASS_UNIT_LABELS,
  MATERIAL_CATEGORY_LABELS,
  STORAGE_LOCATION_LABELS,
} from '../../utils/operationalValidation';
import { AlertBanner } from '../ui/AlertBanner';
import { FormField, SelectInput, TextInput } from '../ui/FormElements';
import { AnimatedModalShell } from '../ui/MotionPrimitives';

export type InventoryActionKind =
  | 'receipt'
  | 'transfer'
  | 'consumption'
  | 'adjustment'
  | null;

interface InventoryActionModalProps {
  actionType: InventoryActionKind;
  items: InventoryItem[];
  preselectedItem: InventoryItem | null;
  onClose: () => void;
  onSubmit: (
    payload: Omit<InventoryActionPayload, 'isDemoData'>,
  ) => { ok: boolean; error?: string };
}

const ACTION_TITLES: Record<Exclude<InventoryActionKind, null>, string> = {
  receipt: 'Receive Stock into Storage',
  transfer: 'Transfer Stock Between Locations',
  consumption: 'Record Material Consumption',
  adjustment: 'Adjust Stock with Documented Reason',
};

const LOCATION_OPTIONS: { value: StorageLocationId; label: string }[] = [
  { value: 'cold_room', label: 'Cold room' },
  { value: 'yard', label: 'Yard' },
  { value: 'dry_warehouse', label: 'Dry warehouse' },
  { value: 'dispatch_bay', label: 'Dispatch bay' },
  { value: 'other', label: 'Other storage location' },
];

export function InventoryActionModal({
  actionType,
  items,
  preselectedItem,
  onClose,
  onSubmit,
}: InventoryActionModalProps) {
  const [selectedItemId, setSelectedItemId] = useState('');
  const [materialName, setMaterialName] = useState('');
  const [category, setCategory] = useState<MaterialCategory>('raw_produce');
  const [quantityRaw, setQuantityRaw] = useState('');
  const [unit, setUnit] = useState<MassUnit>('kg');
  const [destinationLocation, setDestinationLocation] =
    useState<StorageLocationId>('yard');
  const [adjustmentDirection, setAdjustmentDirection] = useState<
    'increase' | 'decrease'
  >('decrease');
  const [date, setDate] = useState('2026-11-29');
  const [reference, setReference] = useState('');
  const [reason, setReason] = useState('');
  const [notes, setNotes] = useState('');
  const [evidenceStatus, setEvidenceStatus] =
    useState<OperationalEvidenceStatus>('recorded');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!actionType) return;
    setErrorMsg(null);
    setQuantityRaw('');
    setReference('');
    setReason('');
    setNotes('');
    setDate('2026-11-29');
    setAdjustmentDirection('decrease');

    const firstAvailable = preselectedItem ?? items[0] ?? null;
    if (actionType === 'receipt') {
      setSelectedItemId(preselectedItem?.id ?? '');
      setMaterialName(preselectedItem?.materialName ?? '');
      setCategory(preselectedItem?.category ?? 'raw_produce');
      setUnit(preselectedItem?.unit ?? 'kg');
      setDestinationLocation(preselectedItem?.location ?? 'yard');
      setEvidenceStatus('supported_by_evidence');
    } else if (firstAvailable) {
      setSelectedItemId(firstAvailable.id);
      setMaterialName(firstAvailable.materialName);
      setCategory(firstAvailable.category);
      setUnit(firstAvailable.unit);
      setDestinationLocation(
        firstAvailable.location === 'cold_room' ? 'yard' : 'cold_room',
      );
      setEvidenceStatus('recorded');
    } else {
      setSelectedItemId('');
    }
  }, [actionType, preselectedItem, items]);

  const selectedItem = items.find((i) => i.id === selectedItemId) ?? null;

  const handleItemChange = (itemId: string) => {
    setSelectedItemId(itemId);
    const found = items.find((i) => i.id === itemId);
    if (found) {
      setMaterialName(found.materialName);
      setCategory(found.category);
      setUnit(found.unit);
      if (actionType === 'transfer' && destinationLocation === found.location) {
        setDestinationLocation(
          found.location === 'cold_room' ? 'yard' : 'cold_room',
        );
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!actionType) return;
    const parsedQty = Number(quantityRaw);
    if (!quantityRaw.trim() || !Number.isFinite(parsedQty) || parsedQty <= 0) {
      setErrorMsg('Enter a valid quantity greater than zero using the selected unit.');
      return;
    }

    if (actionType === 'receipt' && !materialName.trim()) {
      setErrorMsg('Enter the name of the material received.');
      return;
    }

    if (actionType !== 'receipt' && !selectedItem) {
      setErrorMsg('Select an existing inventory lot first.');
      return;
    }

    const res = onSubmit({
      actionType,
      itemId: selectedItem?.id,
      materialName: selectedItem ? selectedItem.materialName : materialName.trim(),
      category: selectedItem ? selectedItem.category : category,
      quantity: parsedQty,
      unit: selectedItem ? selectedItem.unit : unit,
      originLocation: selectedItem?.location,
      destinationLocation:
        actionType === 'receipt' || actionType === 'transfer'
          ? destinationLocation
          : undefined,
      adjustmentDirection:
        actionType === 'adjustment' ? adjustmentDirection : undefined,
      date,
      reference,
      reason: reason.trim() || undefined,
      notes: notes.trim() || undefined,
      evidenceStatus,
    });

    if (!res.ok && res.error) {
      setErrorMsg(res.error);
      return;
    }
    onClose();
  };

  return (
    <AnimatedModalShell
      open={Boolean(actionType)}
      onClose={onClose}
      labelledBy="inventory-action-title"
      maxWidthClass="max-w-xl"
    >
      {actionType ? (
        <form
          onSubmit={handleSubmit}
          className="flex min-h-0 flex-1 flex-col"
        >
        <div className="flex items-start justify-between gap-4 border-b border-[#DDE3DD] px-5 py-4 sm:px-6">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#347C65]">
              Inventory Movement (Demo Workspace)
            </p>
            <h2
              id="inventory-action-title"
              className="mt-0.5 text-base font-semibold text-[#174B3A]"
            >
              {ACTION_TITLES[actionType]}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close inventory action dialog"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-[#65736C] hover:bg-[#E9EFE8] hover:text-[#174B3A]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5 sm:px-6">
          {actionType === 'transfer' ? (
            <AlertBanner
              tone="info"
              title="Transfers do not create new stock or double-count inventory"
            >
              Moving stock from {selectedItem ? STORAGE_LOCATION_LABELS[selectedItem.location] : 'an origin location'} to another storage area reduces the origin lot and adds to the destination lot while logging a transfer record.
            </AlertBanner>
          ) : null}

          {actionType === 'receipt' ? (
            <>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField id="inv-rec-name" label="Material name *">
                  <TextInput
                    id="inv-rec-name"
                    value={materialName}
                    onChange={(e) => setMaterialName(e.target.value)}
                    placeholder="e.g. Fresh Cassava Tubers (TMS 419)"
                  />
                </FormField>

                <FormField id="inv-rec-cat" label="Category *">
                  <SelectInput
                    id="inv-rec-cat"
                    value={category}
                    onChange={(e) =>
                      setCategory(e.target.value as MaterialCategory)
                    }
                    options={Object.entries(MATERIAL_CATEGORY_LABELS).map(
                      ([value, label]) => ({ value, label }),
                    )}
                  />
                </FormField>
              </div>
            </>
          ) : (
            <FormField
              id="inv-act-item"
              label="Select stock lot *"
              hint={
                selectedItem
                  ? `Currently in ${STORAGE_LOCATION_LABELS[selectedItem.location]} · On hand: ${selectedItem.quantityOnHand ?? 0} ${MASS_UNIT_LABELS[selectedItem.unit]}`
                  : 'No stock lots available yet. Receive stock first.'
              }
            >
              <SelectInput
                id="inv-act-item"
                value={selectedItemId}
                onChange={(e) => handleItemChange(e.target.value)}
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
          )}

          {actionType === 'transfer' && selectedItem ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField id="inv-trf-origin" label="Origin location">
                <TextInput
                  id="inv-trf-origin"
                  value={STORAGE_LOCATION_LABELS[selectedItem.location]}
                  disabled
                />
              </FormField>

              <FormField id="inv-trf-dest" label="Destination location *">
                <SelectInput
                  id="inv-trf-dest"
                  value={destinationLocation}
                  onChange={(e) =>
                    setDestinationLocation(e.target.value as StorageLocationId)
                  }
                  options={LOCATION_OPTIONS.filter(
                    (loc) => loc.value !== selectedItem.location,
                  )}
                />
              </FormField>
            </div>
          ) : null}

          {actionType === 'receipt' ? (
            <FormField id="inv-rec-loc" label="Destination storage location *">
              <SelectInput
                id="inv-rec-loc"
                value={destinationLocation}
                onChange={(e) =>
                  setDestinationLocation(e.target.value as StorageLocationId)
                }
                options={LOCATION_OPTIONS}
              />
            </FormField>
          ) : null}

          {actionType === 'adjustment' ? (
            <FormField id="inv-adj-dir" label="Adjustment direction *">
              <SelectInput
                id="inv-adj-dir"
                value={adjustmentDirection}
                onChange={(e) =>
                  setAdjustmentDirection(e.target.value as 'increase' | 'decrease')
                }
                options={[
                  { value: 'decrease', label: 'Decrease stock (count lower than book)' },
                  { value: 'increase', label: 'Increase stock (count higher than book)' },
                ]}
              />
            </FormField>
          ) : null}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormField
              id="inv-act-qty"
              label={`Quantity (${selectedItem ? MASS_UNIT_LABELS[selectedItem.unit] : MASS_UNIT_LABELS[unit]}) *`}
            >
              <TextInput
                id="inv-act-qty"
                type="number"
                min="0"
                step="any"
                value={quantityRaw}
                onChange={(e) => setQuantityRaw(e.target.value)}
                placeholder="e.g. 450"
              />
            </FormField>

            {actionType === 'receipt' ? (
              <FormField id="inv-rec-unit" label="Unit *">
                <SelectInput
                  id="inv-rec-unit"
                  value={unit}
                  onChange={(e) => setUnit(e.target.value as MassUnit)}
                  options={[
                    { value: 'kg', label: 'Kilograms (kg)' },
                    { value: 'tonnes', label: 'Metric tonnes' },
                    { value: 'bags_50kg', label: '50 kg bags' },
                    { value: 'crates_25kg', label: '25 kg crates' },
                  ]}
                />
              </FormField>
            ) : (
              <FormField id="inv-act-date" label="Movement date *">
                <TextInput
                  id="inv-act-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </FormField>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {actionType === 'receipt' ? (
              <FormField id="inv-rec-date" label="Receipt date *">
                <TextInput
                  id="inv-rec-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </FormField>
            ) : null}

            <FormField
              id="inv-act-ref"
              label={
                actionType === 'receipt'
                  ? 'Supplier / waybill reference *'
                  : actionType === 'consumption'
                    ? 'Production batch / issue slip *'
                    : 'Movement reference *'
              }
            >
              <TextInput
                id="inv-act-ref"
                value={reference}
                onChange={(e) => setReference(e.target.value)}
                placeholder={
                  actionType === 'receipt'
                    ? 'e.g. Odeda Co-op · WB-912'
                    : actionType === 'transfer'
                      ? 'e.g. TRF-2026-41'
                      : 'e.g. B-2026-119'
                }
              />
            </FormField>

            <FormField id="inv-act-evidence" label="Evidence status">
              <SelectInput
                id="inv-act-evidence"
                value={evidenceStatus}
                onChange={(e) =>
                  setEvidenceStatus(e.target.value as OperationalEvidenceStatus)
                }
                options={[
                  { value: 'recorded', label: 'Recorded' },
                  { value: 'supported_by_evidence', label: 'Supported by evidence' },
                  { value: 'self_reported', label: 'Self-reported' },
                  { value: 'estimated', label: 'Estimated' },
                  { value: 'awaiting_confirmation', label: 'Awaiting confirmation' },
                ]}
              />
            </FormField>
          </div>

          {actionType === 'adjustment' || actionType === 'consumption' ? (
            <FormField
              id="inv-act-reason"
              label={
                actionType === 'adjustment'
                  ? 'Documented adjustment reason *'
                  : 'Production line / purpose (optional)'
              }
            >
              <TextInput
                id="inv-act-reason"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder={
                  actionType === 'adjustment'
                    ? 'e.g. Physical cycle count correction on Rack A2'
                    : 'e.g. Issued to HQCF Line 1'
                }
              />
            </FormField>
          ) : null}

          <FormField id="inv-act-notes" label="Notes (optional)">
            <TextInput
              id="inv-act-notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Any handling conditions or observation notes"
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
            disabled={actionType !== 'receipt' && items.length === 0}
            className="inline-flex h-9 items-center rounded-xl bg-[#174B3A] px-4 text-xs font-semibold text-white hover:bg-[#347C65] disabled:cursor-not-allowed disabled:opacity-50"
          >
            Confirm Demo Movement
          </button>
        </div>
        </form>
      ) : null}
    </AnimatedModalShell>
  );
}
