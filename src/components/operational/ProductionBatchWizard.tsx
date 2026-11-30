import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Plus, Trash2, X } from 'lucide-react';
import type {
  InventoryItem,
  MassUnit,
  OperationalEvidenceStatus,
  ProductionBatchRecord,
  ProductionRecordStatus,
  ProductSkuOption,
} from '../../types/operational';
import {
  MASS_UNIT_LABELS,
  summarizeEnteredBatchMasses,
  validateProductionBatchStep,
} from '../../utils/operationalValidation';
import { AlertBanner } from '../ui/AlertBanner';
import { FormField, SelectInput, TextInput } from '../ui/FormElements';
import { AnimatedModalShell } from '../ui/MotionPrimitives';

type WizardStep = 'info' | 'materials' | 'output' | 'losses' | 'review';

const STEPS: { id: WizardStep; code: string; title: string }[] = [
  { id: 'info', code: 'A', title: 'Production information' },
  { id: 'materials', code: 'B', title: 'Materials used' },
  { id: 'output', code: 'C', title: 'Production output' },
  { id: 'losses', code: 'D', title: 'Losses & by-products' },
  { id: 'review', code: 'E', title: 'Review & confirmation' },
];

interface MaterialDraft {
  id: string;
  materialName: string;
  inventoryItemId: string;
  quantityRaw: string;
  unit: MassUnit;
}

interface ByProductDraft {
  id: string;
  description: string;
  quantityRaw: string;
  unit: MassUnit;
}

interface LossDraft {
  id: string;
  category:
    | 'production_process_loss'
    | 'quality_rejection'
    | 'unexplained_material_difference';
  description: string;
  quantityRaw: string;
  unit: MassUnit;
}

interface ProductionBatchWizardProps {
  open: boolean;
  editingRecord: ProductionBatchRecord | null;
  skus: ProductSkuOption[];
  inventoryItems: InventoryItem[];
  onClose: () => void;
  onSave: (
    payload: Omit<ProductionBatchRecord, 'id' | 'updatedAt' | 'isDemoData'>,
    editingId?: string,
  ) => void;
}

const UNIT_OPTIONS: { value: MassUnit; label: string }[] = [
  { value: 'kg', label: 'Kilograms (kg)' },
  { value: 'tonnes', label: 'Metric tonnes' },
  { value: 'bags_50kg', label: '50 kg bags' },
  { value: 'crates_25kg', label: '25 kg crates' },
];

export function ProductionBatchWizard({
  open,
  editingRecord,
  skus,
  inventoryItems,
  onClose,
  onSave,
}: ProductionBatchWizardProps) {
  const [step, setStep] = useState<WizardStep>('info');
  const [skuCode, setSkuCode] = useState('');
  const [productName, setProductName] = useState('');
  const [productionDate, setProductionDate] = useState('');
  const [batchReference, setBatchReference] = useState('');
  const [status, setStatus] = useState<ProductionRecordStatus>('completed');

  const [materialsUsed, setMaterialsUsed] = useState<MaterialDraft[]>([]);
  const [saleableOutputRaw, setSaleableOutputRaw] = useState('');
  const [saleableUnit, setSaleableUnit] = useState<MassUnit>('kg');
  const [packCountNote, setPackCountNote] = useState('');

  const [byProducts, setByProducts] = useState<ByProductDraft[]>([]);
  const [losses, setLosses] = useState<LossDraft[]>([]);

  const [evidenceStatus, setEvidenceStatus] =
    useState<OperationalEvidenceStatus>('recorded');
  const [evidenceReference, setEvidenceReference] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!open) return;
    setStep('info');
    setErrors({});

    if (editingRecord) {
      setSkuCode(editingRecord.skuCode);
      setProductName(editingRecord.productName);
      setProductionDate(editingRecord.productionDate);
      setBatchReference(editingRecord.batchReference);
      setStatus(editingRecord.status);
      setMaterialsUsed(
        editingRecord.materialsUsed.map((m) => ({
          id: m.id,
          materialName: m.materialName,
          inventoryItemId: m.inventoryItemId ?? '',
          quantityRaw: String(m.quantity),
          unit: m.unit,
        })),
      );
      setSaleableOutputRaw(
        editingRecord.saleableOutput.quantity !== null
          ? String(editingRecord.saleableOutput.quantity)
          : '',
      );
      setSaleableUnit(editingRecord.saleableOutput.unit);
      setPackCountNote(editingRecord.saleableOutput.packCountNote ?? '');
      setByProducts(
        editingRecord.byProducts.map((bp) => ({
          id: bp.id,
          description: bp.description,
          quantityRaw: String(bp.quantity),
          unit: bp.unit,
        })),
      );
      setLosses(
        editingRecord.losses.map((l) => ({
          id: l.id,
          category: l.category,
          description: l.description,
          quantityRaw: String(l.quantity),
          unit: l.unit,
        })),
      );
      setEvidenceStatus(editingRecord.evidenceStatus);
      setEvidenceReference(editingRecord.evidenceReference ?? '');
      setNotes(editingRecord.notes ?? '');
    } else {
      const firstSku = skus[0];
      setSkuCode(firstSku?.skuCode ?? '');
      setProductName(firstSku?.productName ?? '');
      setProductionDate('2026-11-29');
      setBatchReference('');
      setStatus('completed');
      setMaterialsUsed([
        {
          id: 'mat-new-1',
          materialName: firstSku?.commonMaterials[0] ?? '',
          inventoryItemId: '',
          quantityRaw: '',
          unit: 'kg',
        },
      ]);
      setSaleableOutputRaw('');
      setSaleableUnit('kg');
      setPackCountNote('');
      setByProducts([]);
      setLosses([]);
      setEvidenceStatus('recorded');
      setEvidenceReference('');
      setNotes('');
    }
  }, [open, editingRecord, skus]);

  const currentIdx = STEPS.findIndex((s) => s.id === step);

  const draftForValidation = {
    skuCode,
    productName,
    productionDate,
    batchReference,
    materialsUsed,
    saleableOutputRaw,
    status,
    byProducts,
    losses,
    evidenceStatus,
    evidenceReference,
  };

  const handleNext = () => {
    const stepErrors = validateProductionBatchStep(step, draftForValidation);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    setErrors({});
    if (currentIdx < STEPS.length - 1) {
      setStep(STEPS[currentIdx + 1].id);
    }
  };

  const handleBack = () => {
    setErrors({});
    if (currentIdx > 0) {
      setStep(STEPS[currentIdx - 1].id);
    }
  };

  const handleSaveSubmit = () => {
    const allErrors = validateProductionBatchStep('review', draftForValidation);
    if (Object.keys(allErrors).length > 0) {
      setErrors(allErrors);
      return;
    }

    const payload: Omit<ProductionBatchRecord, 'id' | 'updatedAt' | 'isDemoData'> = {
      batchReference: batchReference.trim(),
      skuCode: skuCode || 'CUSTOM-SKU',
      productName: productName.trim(),
      productionDate,
      status,
      materialsUsed: materialsUsed.map((m, idx) => ({
        id: m.id || `mat-${idx}`,
        materialName: m.materialName.trim(),
        inventoryItemId: m.inventoryItemId || undefined,
        quantity: Number(m.quantityRaw),
        unit: m.unit,
      })),
      saleableOutput: {
        quantity: saleableOutputRaw.trim() ? Number(saleableOutputRaw) : null,
        unit: saleableUnit,
        packCountNote: packCountNote.trim() || undefined,
      },
      byProducts: byProducts
        .filter((bp) => bp.description.trim() && bp.quantityRaw.trim())
        .map((bp, idx) => ({
          id: bp.id || `bp-${idx}`,
          description: bp.description.trim(),
          quantity: Number(bp.quantityRaw),
          unit: bp.unit,
        })),
      losses: losses
        .filter((l) => l.description.trim() && l.quantityRaw.trim())
        .map((l, idx) => ({
          id: l.id || `loss-${idx}`,
          category: l.category,
          description: l.description.trim(),
          quantity: Number(l.quantityRaw),
          unit: l.unit,
        })),
      evidenceStatus,
      evidenceReference: evidenceReference.trim() || undefined,
      notes: notes.trim() || undefined,
    };

    onSave(payload, editingRecord?.id);
    onClose();
  };

  const reviewMassSummary = summarizeEnteredBatchMasses({
    materialsUsed: materialsUsed
      .filter((m) => Number.isFinite(Number(m.quantityRaw)) && Number(m.quantityRaw) > 0)
      .map((m) => ({ quantity: Number(m.quantityRaw), unit: m.unit })),
    saleableOutput: {
      quantity: saleableOutputRaw.trim() ? Number(saleableOutputRaw) : null,
      unit: saleableUnit,
    },
    byProducts: byProducts
      .filter((b) => b.quantityRaw.trim())
      .map((b) => ({ quantity: Number(b.quantityRaw), unit: b.unit })),
    losses: losses
      .filter((l) => l.quantityRaw.trim())
      .map((l) => ({ quantity: Number(l.quantityRaw), unit: l.unit })),
  });

  return (
    <AnimatedModalShell
      open={open}
      onClose={onClose}
      labelledBy="production-wizard-title"
      maxWidthClass="max-w-3xl"
    >
      <div className="flex min-h-0 flex-1 flex-col">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#DDE3DD] px-5 py-4 sm:px-6">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#347C65]">
              Guided Production Entry (Demo Mode)
            </p>
            <h2
              id="production-wizard-title"
              className="mt-0.5 text-base font-semibold text-[#174B3A] sm:text-lg"
            >
              {editingRecord
                ? `Edit Batch ${editingRecord.batchReference}`
                : 'Log a Production Batch'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close production batch form"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-[#65736C] hover:bg-[#E9EFE8] hover:text-[#174B3A]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Step Indicator */}
        <div className="border-b border-[#DDE3DD] bg-[#F7F6F0] px-5 py-2.5 sm:px-6">
          <div className="flex flex-wrap items-center gap-2">
            {STEPS.map((s, idx) => {
              const isCurrent = s.id === step;
              const isPast = idx < currentIdx;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    if (idx <= currentIdx) {
                      setErrors({});
                      setStep(s.id);
                    }
                  }}
                  disabled={idx > currentIdx}
                  className={`rounded-md px-2.5 py-1 text-xs transition-colors ${
                    isCurrent
                      ? 'bg-[#174B3A] font-semibold text-white'
                      : isPast
                        ? 'bg-[#E9EFE8] font-medium text-[#174B3A] hover:bg-[#DDE3DD]'
                        : 'text-[#65736C] opacity-70'
                  }`}
                >
                  {s.code}. {s.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5 sm:px-6">
          {step === 'info' ? (
            <div className="space-y-4">
              <p className="text-xs leading-relaxed text-[#65736C]">
                Start with the product SKU, date, and reference number written on your
                production shift sheet.
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField
                  id="batch-sku-select"
                  label="Product or SKU *"
                  error={errors.skuCode}
                >
                  <SelectInput
                    id="batch-sku-select"
                    value={skuCode}
                    onChange={(e) => {
                      const code = e.target.value;
                      setSkuCode(code);
                      const found = skus.find((s) => s.skuCode === code);
                      if (found) setProductName(found.productName);
                    }}
                    options={[
                      ...skus.map((s) => ({
                        value: s.skuCode,
                        label: `${s.productName} (${s.skuCode})`,
                      })),
                      { value: 'CUSTOM-SKU', label: 'Other product / custom entry' },
                    ]}
                  />
                </FormField>

                {skuCode === 'CUSTOM-SKU' ? (
                  <FormField
                    id="batch-custom-product"
                    label="Custom product name *"
                    error={errors.skuCode}
                  >
                    <TextInput
                      id="batch-custom-product"
                      value={productName}
                      onChange={(e) => setProductName(e.target.value)}
                      placeholder="e.g. Packaged Yam Flour"
                    />
                  </FormField>
                ) : (
                  <FormField
                    id="batch-status-select"
                    label="Batch status"
                    hint="Use Draft if packing weights are still pending."
                  >
                    <SelectInput
                      id="batch-status-select"
                      value={status}
                      onChange={(e) =>
                        setStatus(e.target.value as ProductionRecordStatus)
                      }
                      options={[
                        { value: 'completed', label: 'Completed' },
                        { value: 'draft', label: 'Draft (in progress)' },
                        { value: 'needs_review', label: 'Needs review' },
                      ]}
                    />
                  </FormField>
                )}

                <FormField
                  id="batch-production-date"
                  label="Production date *"
                  error={errors.productionDate}
                >
                  <TextInput
                    id="batch-production-date"
                    type="date"
                    value={productionDate}
                    onChange={(e) => setProductionDate(e.target.value)}
                  />
                </FormField>

                <FormField
                  id="batch-reference-input"
                  label="Batch / reference number *"
                  hint="Example: B-2026-119 or SHIFT-24A"
                  error={errors.batchReference}
                >
                  <TextInput
                    id="batch-reference-input"
                    value={batchReference}
                    onChange={(e) => setBatchReference(e.target.value)}
                    placeholder="e.g. B-2026-119"
                  />
                </FormField>
              </div>
            </div>
          ) : null}

          {step === 'materials' ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs leading-relaxed text-[#65736C]">
                  Record the raw crops or ingredients weighed into this batch. Only
                  record weights you actually measured or logged.
                </p>
                <button
                  type="button"
                  onClick={() =>
                    setMaterialsUsed((prev) => [
                      ...prev,
                      {
                        id: `mat-new-${prev.length + 1}`,
                        materialName: '',
                        inventoryItemId: '',
                        quantityRaw: '',
                        unit: 'kg',
                      },
                    ])
                  }
                  className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#DDE3DD] bg-white px-3 text-xs font-semibold text-[#174B3A] hover:border-[#347C65] hover:bg-[#E9EFE8]"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Add Material</span>
                </button>
              </div>

              {errors.materials ? (
                <p role="alert" className="text-xs font-medium text-[#8F3824]">
                  {errors.materials}
                </p>
              ) : null}

              <div className="space-y-3">
                {materialsUsed.map((row, idx) => (
                  <div
                    key={row.id}
                    className="grid grid-cols-1 gap-3 rounded-lg border border-[#DDE3DD] bg-[#F7F6F0]/60 p-3.5 sm:grid-cols-12"
                  >
                    <div className="sm:col-span-5">
                      <FormField
                        id={`mat-name-${idx}`}
                        label="Material used *"
                        error={errors[`material_name_${idx}`]}
                      >
                        <TextInput
                          id={`mat-name-${idx}`}
                          value={row.materialName}
                          onChange={(e) =>
                            setMaterialsUsed((prev) =>
                              prev.map((item, i) =>
                                i === idx
                                  ? { ...item, materialName: e.target.value }
                                  : item,
                              ),
                            )
                          }
                          placeholder="e.g. Fresh Cassava Tubers"
                        />
                      </FormField>
                      {inventoryItems.length > 0 ? (
                        <select
                          aria-label={`Fill from inventory for material ${idx + 1}`}
                          value={row.inventoryItemId}
                          onChange={(e) => {
                            const inv = inventoryItems.find(
                              (item) => item.id === e.target.value,
                            );
                            setMaterialsUsed((prev) =>
                              prev.map((item, i) =>
                                i === idx
                                  ? {
                                      ...item,
                                      inventoryItemId: e.target.value,
                                      materialName: inv
                                        ? inv.materialName
                                        : item.materialName,
                                      unit: inv ? inv.unit : item.unit,
                                    }
                                  : item,
                              ),
                            );
                          }}
                          className="mt-1.5 w-full rounded border border-[#DDE3DD] bg-white px-2 py-1 text-[11px] text-[#65736C]"
                        >
                          <option value="">Optional: link stock lot...</option>
                          {inventoryItems.map((inv) => (
                            <option key={inv.id} value={inv.id}>
                              {inv.materialName} ({inv.quantityOnHand ?? 0}{' '}
                              {MASS_UNIT_LABELS[inv.unit]})
                            </option>
                          ))}
                        </select>
                      ) : null}
                    </div>

                    <div className="sm:col-span-3">
                      <FormField
                        id={`mat-qty-${idx}`}
                        label="Quantity *"
                        error={errors[`material_qty_${idx}`]}
                      >
                        <TextInput
                          id={`mat-qty-${idx}`}
                          type="number"
                          min="0"
                          step="any"
                          value={row.quantityRaw}
                          onChange={(e) =>
                            setMaterialsUsed((prev) =>
                              prev.map((item, i) =>
                                i === idx
                                  ? { ...item, quantityRaw: e.target.value }
                                  : item,
                              ),
                            )
                          }
                          placeholder="e.g. 2500"
                        />
                      </FormField>
                    </div>

                    <div className="sm:col-span-3">
                      <FormField id={`mat-unit-${idx}`} label="Unit">
                        <SelectInput
                          id={`mat-unit-${idx}`}
                          value={row.unit}
                          onChange={(e) =>
                            setMaterialsUsed((prev) =>
                              prev.map((item, i) =>
                                i === idx
                                  ? { ...item, unit: e.target.value as MassUnit }
                                  : item,
                              ),
                            )
                          }
                          options={UNIT_OPTIONS}
                        />
                      </FormField>
                    </div>

                    <div className="flex items-end sm:col-span-1 sm:justify-end">
                      <button
                        type="button"
                        disabled={materialsUsed.length <= 1}
                        onClick={() =>
                          setMaterialsUsed((prev) => prev.filter((_, i) => i !== idx))
                        }
                        aria-label={`Remove material row ${idx + 1}`}
                        className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#DDE3DD] bg-white text-[#65736C] hover:border-[#C96C55] hover:text-[#8F3824] disabled:cursor-not-allowed disabled:opacity-40"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {step === 'output' ? (
            <div className="space-y-4">
              <p className="text-xs leading-relaxed text-[#65736C]">
                Enter only the finished, quality-approved product ready for packing or
                sale. Leave blank only if you are saving this batch as an in-progress
                draft.
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField
                  id="batch-saleable-qty"
                  label="Saleable finished output"
                  hint="Excludes peels, bran, rejects, and floor spillage."
                  error={errors.saleableOutput}
                >
                  <TextInput
                    id="batch-saleable-qty"
                    type="number"
                    min="0"
                    step="any"
                    value={saleableOutputRaw}
                    onChange={(e) => setSaleableOutputRaw(e.target.value)}
                    placeholder="e.g. 1850"
                  />
                </FormField>

                <FormField id="batch-saleable-unit" label="Output unit">
                  <SelectInput
                    id="batch-saleable-unit"
                    value={saleableUnit}
                    onChange={(e) => setSaleableUnit(e.target.value as MassUnit)}
                    options={UNIT_OPTIONS}
                  />
                </FormField>
              </div>

              <FormField
                id="batch-pack-count"
                label="Bag / carton tally note (optional)"
                hint="Example: 37 x 50 kg bags packed on Line 1"
              >
                <TextInput
                  id="batch-pack-count"
                  value={packCountNote}
                  onChange={(e) => setPackCountNote(e.target.value)}
                  placeholder="e.g. 37 x 50 kg bags"
                />
              </FormField>
            </div>
          ) : null}

          {step === 'losses' ? (
            <div className="space-y-5">
              <AlertBanner
                tone="info"
                title="Normal peels and bran are never counted as avoidable waste"
              >
                Keep unavoidable crop parts separate from preventable floor waste or
                quality rejects. Any remaining weight difference (such as drying moisture)
                stays labelled as an unexplained difference—not confirmed waste.
              </AlertBanner>

              {/* Unavoidable By-Products */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="text-xs font-semibold text-[#174B3A]">
                      Unavoidable by-products (peels, bran, husks)
                    </h3>
                    <p className="text-[11px] text-[#65736C]">
                      Natural crop fractions separated during normal processing.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setByProducts((prev) => [
                        ...prev,
                        {
                          id: `bp-new-${prev.length + 1}`,
                          description: '',
                          quantityRaw: '',
                          unit: 'kg',
                        },
                      ])
                    }
                    className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#DDE3DD] bg-white px-2.5 text-xs font-semibold text-[#174B3A] hover:bg-[#E9EFE8]"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Add By-product</span>
                  </button>
                </div>

                {byProducts.length === 0 ? (
                  <p className="rounded-lg border border-dashed border-[#DDE3DD] bg-[#F7F6F0]/60 px-3 py-2.5 text-xs text-[#65736C]">
                    No by-products added yet. Click &ldquo;Add By-product&rdquo; if peels or
                    bran were weighed.
                  </p>
                ) : (
                  byProducts.map((bp, idx) => (
                    <div
                      key={bp.id}
                      className="grid grid-cols-1 gap-3 rounded-lg border border-[#DDE3DD] bg-[#F7F6F0]/50 p-3 sm:grid-cols-12"
                    >
                      <div className="sm:col-span-6">
                        <FormField
                          id={`bp-desc-${idx}`}
                          label="By-product description"
                          error={errors[`byproduct_desc_${idx}`]}
                        >
                          <TextInput
                            id={`bp-desc-${idx}`}
                            value={bp.description}
                            onChange={(e) =>
                              setByProducts((prev) =>
                                prev.map((item, i) =>
                                  i === idx
                                    ? { ...item, description: e.target.value }
                                    : item,
                                ),
                              )
                            }
                            placeholder="e.g. Cassava peels sold as feed"
                          />
                        </FormField>
                      </div>
                      <div className="sm:col-span-3">
                        <FormField
                          id={`bp-qty-${idx}`}
                          label="Quantity"
                          error={errors[`byproduct_qty_${idx}`]}
                        >
                          <TextInput
                            id={`bp-qty-${idx}`}
                            type="number"
                            min="0"
                            step="any"
                            value={bp.quantityRaw}
                            onChange={(e) =>
                              setByProducts((prev) =>
                                prev.map((item, i) =>
                                  i === idx
                                    ? { ...item, quantityRaw: e.target.value }
                                    : item,
                                ),
                              )
                            }
                          />
                        </FormField>
                      </div>
                      <div className="sm:col-span-2">
                        <FormField id={`bp-unit-${idx}`} label="Unit">
                          <SelectInput
                            id={`bp-unit-${idx}`}
                            value={bp.unit}
                            onChange={(e) =>
                              setByProducts((prev) =>
                                prev.map((item, i) =>
                                  i === idx
                                    ? { ...item, unit: e.target.value as MassUnit }
                                    : item,
                                ),
                              )
                            }
                            options={UNIT_OPTIONS}
                          />
                        </FormField>
                      </div>
                      <div className="flex items-end sm:col-span-1">
                        <button
                          type="button"
                          onClick={() =>
                            setByProducts((prev) => prev.filter((_, i) => i !== idx))
                          }
                          aria-label={`Remove by-product ${idx + 1}`}
                          className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#DDE3DD] bg-white text-[#65736C] hover:text-[#8F3824]"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Process Losses & Rejections */}
              <div className="space-y-2.5 border-t border-[#DDE3DD] pt-4">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="text-xs font-semibold text-[#8F3824]">
                      Production waste, quality rejections &amp; unexplained variances
                    </h3>
                    <p className="text-[11px] text-[#65736C]">
                      Log floor spillage, scorched batches, rejected output, or unweighed
                      losses separately.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setLosses((prev) => [
                        ...prev,
                        {
                          id: `loss-new-${prev.length + 1}`,
                          category: 'production_process_loss',
                          description: '',
                          quantityRaw: '',
                          unit: 'kg',
                        },
                      ])
                    }
                    className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#DDE3DD] bg-white px-2.5 text-xs font-semibold text-[#8F3824] hover:bg-[#FBF0ED]"
                  >
                    <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Add Loss Entry</span>
                  </button>
                </div>

                {losses.length === 0 ? (
                  <p className="rounded-lg border border-dashed border-[#DDE3DD] bg-[#F7F6F0]/60 px-3 py-2.5 text-xs text-[#65736C]">
                    No process losses or rejections entered for this batch.
                  </p>
                ) : (
                  losses.map((loss, idx) => (
                    <div
                      key={loss.id}
                      className="grid grid-cols-1 gap-3 rounded-lg border border-[#DDE3DD] bg-[#F7F6F0]/50 p-3 sm:grid-cols-12"
                    >
                      <div className="sm:col-span-4">
                        <FormField id={`loss-cat-${idx}`} label="Loss category">
                          <SelectInput
                            id={`loss-cat-${idx}`}
                            value={loss.category}
                            onChange={(e) =>
                              setLosses((prev) =>
                                prev.map((item, i) =>
                                  i === idx
                                    ? {
                                        ...item,
                                        category: e.target.value as LossDraft['category'],
                                      }
                                    : item,
                                ),
                              )
                            }
                            options={[
                              {
                                value: 'production_process_loss',
                                label: 'Production process loss',
                              },
                              { value: 'quality_rejection', label: 'Quality rejection' },
                              {
                                value: 'unexplained_material_difference',
                                label: 'Unexplained difference',
                              },
                            ]}
                          />
                        </FormField>
                      </div>
                      <div className="sm:col-span-4">
                        <FormField
                          id={`loss-desc-${idx}`}
                          label="What happened"
                          error={errors[`loss_desc_${idx}`]}
                        >
                          <TextInput
                            id={`loss-desc-${idx}`}
                            value={loss.description}
                            onChange={(e) =>
                              setLosses((prev) =>
                                prev.map((item, i) =>
                                  i === idx
                                    ? { ...item, description: e.target.value }
                                    : item,
                                ),
                              )
                            }
                            placeholder="e.g. Press spillage"
                          />
                        </FormField>
                      </div>
                      <div className="sm:col-span-2">
                        <FormField
                          id={`loss-qty-${idx}`}
                          label="Quantity"
                          error={errors[`loss_qty_${idx}`]}
                        >
                          <TextInput
                            id={`loss-qty-${idx}`}
                            type="number"
                            min="0"
                            step="any"
                            value={loss.quantityRaw}
                            onChange={(e) =>
                              setLosses((prev) =>
                                prev.map((item, i) =>
                                  i === idx
                                    ? { ...item, quantityRaw: e.target.value }
                                    : item,
                                ),
                              )
                            }
                          />
                        </FormField>
                      </div>
                      <div className="sm:col-span-1">
                        <FormField id={`loss-unit-${idx}`} label="Unit">
                          <SelectInput
                            id={`loss-unit-${idx}`}
                            value={loss.unit}
                            onChange={(e) =>
                              setLosses((prev) =>
                                prev.map((item, i) =>
                                  i === idx
                                    ? { ...item, unit: e.target.value as MassUnit }
                                    : item,
                                ),
                              )
                            }
                            options={UNIT_OPTIONS}
                          />
                        </FormField>
                      </div>
                      <div className="flex items-end sm:col-span-1">
                        <button
                          type="button"
                          onClick={() =>
                            setLosses((prev) => prev.filter((_, i) => i !== idx))
                          }
                          aria-label={`Remove loss row ${idx + 1}`}
                          className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#DDE3DD] bg-white text-[#65736C] hover:text-[#8F3824]"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          ) : null}

          {step === 'review' ? (
            <div className="space-y-4">
              <div className="rounded-xl border border-[#DDE3DD] bg-[#F7F6F0] p-4">
                <p className="text-xs font-semibold text-[#174B3A]">
                  Entered batch quantities summary (before backend yield engine)
                </p>
                <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div className="rounded-lg border border-[#DDE3DD] bg-white p-3">
                    <p className="text-[11px] text-[#65736C]">Materials entered</p>
                    <p className="mt-1 font-[family-name:var(--font-mono)] text-sm font-semibold text-[#202B27] tabular-nums">
                      {reviewMassSummary.totalMaterialsInputKg !== null
                        ? `${reviewMassSummary.totalMaterialsInputKg.toLocaleString('en-NG')} kg eq.`
                        : 'Mixed units'}
                    </p>
                  </div>
                  <div className="rounded-lg border border-[#DDE3DD] bg-white p-3">
                    <p className="text-[11px] text-[#65736C]">Saleable output</p>
                    <p className="mt-1 font-[family-name:var(--font-mono)] text-sm font-semibold text-[#174B3A] tabular-nums">
                      {reviewMassSummary.saleableOutputKg !== null
                        ? `${reviewMassSummary.saleableOutputKg.toLocaleString('en-NG')} kg eq.`
                        : 'Not recorded'}
                    </p>
                  </div>
                  <div className="rounded-lg border border-[#DDE3DD] bg-white p-3">
                    <p className="text-[11px] text-[#65736C]">By-products</p>
                    <p className="mt-1 font-[family-name:var(--font-mono)] text-sm font-semibold text-[#202B27] tabular-nums">
                      {reviewMassSummary.totalByProductsKg !== null
                        ? `${reviewMassSummary.totalByProductsKg.toLocaleString('en-NG')} kg eq.`
                        : '0 kg'}
                    </p>
                  </div>
                  <div className="rounded-lg border border-[#DDE3DD] bg-white p-3">
                    <p className="text-[11px] text-[#65736C]">Recorded losses</p>
                    <p className="mt-1 font-[family-name:var(--font-mono)] text-sm font-semibold text-[#8F3824] tabular-nums">
                      {reviewMassSummary.totalRecordedLossesKg !== null
                        ? `${reviewMassSummary.totalRecordedLossesKg.toLocaleString('en-NG')} kg eq.`
                        : '0 kg'}
                    </p>
                  </div>
                </div>

                {reviewMassSummary.unaccountedDifferenceKg !== null &&
                reviewMassSummary.unaccountedDifferenceKg > 0 ? (
                  <p className="mt-3 text-xs text-[#65736C]">
                    Remaining unweighed difference:{' '}
                    <span className="font-[family-name:var(--font-mono)] font-semibold text-[#202B27] tabular-nums">
                      {reviewMassSummary.unaccountedDifferenceKg.toLocaleString('en-NG')} kg
                    </span>{' '}
                    (for example, moisture evaporation during drying—kept distinct and not
                    classified as confirmed waste).
                  </p>
                ) : null}
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField
                  id="batch-evidence-status"
                  label="Evidence status"
                  hint="Attaching a document reference does not automatically verify a claim."
                >
                  <SelectInput
                    id="batch-evidence-status"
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

                <FormField
                  id="batch-evidence-ref"
                  label="Supporting slip or reference"
                  error={errors.evidenceReference}
                >
                  <TextInput
                    id="batch-evidence-ref"
                    value={evidenceReference}
                    onChange={(e) => setEvidenceReference(e.target.value)}
                    placeholder="e.g. WB-2026-880 · Shift Sheet #14"
                  />
                </FormField>
              </div>

              <FormField id="batch-notes" label="Supervisor notes (optional)">
                <TextInput
                  id="batch-notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any equipment stops, moisture notes, or batch context"
                />
              </FormField>

              <AlertBanner tone="caution" title="Demo workspace save">
                Saving updates temporary in-memory demo records only and does not persist
                to a backend database.
              </AlertBanner>
            </div>
          ) : null}
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DDE3DD] bg-[#F7F6F0]/70 px-5 py-3.5 sm:px-6">
          <button
            type="button"
            onClick={currentIdx === 0 ? onClose : handleBack}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#DDE3DD] bg-white px-3.5 text-xs font-semibold text-[#174B3A] transition-colors hover:border-[#347C65] hover:bg-[#E9EFE8]"
          >
            {currentIdx > 0 ? (
              <>
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Previous Step</span>
              </>
            ) : (
              <span>Cancel</span>
            )}
          </button>

          {step !== 'review' ? (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#174B3A] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#347C65]"
            >
              <span>Next Step</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSaveSubmit}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#174B3A] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#347C65]"
            >
              <span>
                {editingRecord ? 'Save Demo Changes' : 'Save Demo Batch'}
              </span>
            </button>
          )}
        </div>
      </div>
    </AnimatedModalShell>
  );
}
