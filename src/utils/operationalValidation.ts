import type {
  EnergyCarrier,
  EnergyRecord,
  EnergyUnit,
  InventoryItem,
  InventoryMovement,
  MassUnit,
  MaterialCategory,
  MaterialLossCategory,
  OperationalEvidenceStatus,
  OperationalStage,
  ProductionBatchRecord,
  SpoilageCause,
  SpoilageRecord,
  StockStatus,
  StorageLocationId,
} from '../types/operational';

export const MASS_UNIT_LABELS: Record<MassUnit, string> = {
  kg: 'kg',
  tonnes: 'tonnes',
  bags_50kg: '50 kg bags',
  crates_25kg: '25 kg crates',
};

export const STORAGE_LOCATION_LABELS: Record<StorageLocationId, string> = {
  cold_room: 'Cold room',
  yard: 'Yard',
  dry_warehouse: 'Dry warehouse',
  dispatch_bay: 'Dispatch bay',
  other: 'Other storage location',
};

export const MATERIAL_CATEGORY_LABELS: Record<MaterialCategory, string> = {
  raw_produce: 'Raw produce',
  packaging: 'Packaging & supplies',
  work_in_progress: 'Work in progress',
  finished_goods: 'Finished goods',
};

export const STOCK_STATUS_LABELS: Record<StockStatus, string> = {
  healthy: 'Available',
  low_stock: 'Low stock',
  ageing_risk: 'Ageing risk',
  quarantined: 'On hold',
  empty: 'Depleted',
};

export const LOSS_CATEGORY_META: Record<
  MaterialLossCategory,
  { label: string; description: string; toneClass: string }
> = {
  inventory_spoilage: {
    label: 'Inventory spoilage',
    description:
      'Stored raw produce or finished goods lost to heat, moisture, pests, or holding delays before processing or sale.',
    toneClass: 'bg-[#FBF0ED] text-[#8F3824] border-[#C96C55]/45',
  },
  production_process_loss: {
    label: 'Production process loss',
    description:
      'Preventable spillage, scorching, or machine losses recorded during active processing.',
    toneClass: 'bg-[#FBF0ED] text-[#8F3824] border-[#C96C55]/45',
  },
  quality_rejection: {
    label: 'Quality rejection',
    description:
      'Output or incoming stock rejected for failing moisture, cleanliness, or buyer grade standards.',
    toneClass: 'bg-[#FDF7EA] text-[#6E4B0A] border-[#E9D3A3]',
  },
  unavoidable_byproducts: {
    label: 'Unavoidable by-products',
    description:
      'Natural crop parts (peels, bran, husks, chaff) separated during normal processing—not avoidable waste.',
    toneClass: 'bg-[#E9EFE8] text-[#174B3A] border-[#347C65]/40',
  },
  unexplained_material_difference: {
    label: 'Unexplained material differences',
    description:
      'Weight gap between entered inputs and outputs (such as unweighed drying moisture or missing scale logs)—never treated as confirmed waste.',
    toneClass: 'bg-[#F7F6F0] text-[#202B27] border-[#DDE3DD]',
  },
};

export const SPOILAGE_CAUSE_LABELS: Record<SpoilageCause, string> = {
  ambient_heat_delay: 'Ambient heat & processing delay',
  moisture_or_mould: 'Moisture ingress or mould',
  pest_damage: 'Pest or rodent damage',
  transit_bruising: 'Transit bruising / handling damage',
  cold_room_outage: 'Cold room power interruption',
  expired_shelf_life: 'Shelf life exceeded',
  other: 'Other documented cause',
};

export const ENERGY_CARRIER_META: Record<
  EnergyCarrier,
  {
    label: string;
    allowedUnits: EnergyUnit[];
    defaultUnit: EnergyUnit;
    unitHelp: string;
  }
> = {
  grid_electricity: {
    label: 'Grid electricity',
    allowedUnits: ['kWh'],
    defaultUnit: 'kWh',
    unitHelp: 'Measured in kilowatt-hours (kWh) from your DisCo meter or utility bill.',
  },
  generator_electricity: {
    label: 'Generator electricity',
    allowedUnits: ['kWh'],
    defaultUnit: 'kWh',
    unitHelp: 'Measured in kWh from a generator sub-meter or inverter output log.',
  },
  diesel: {
    label: 'Diesel',
    allowedUnits: ['litres'],
    defaultUnit: 'litres',
    unitHelp: 'Measured in litres bought or drawn for generators and burners.',
  },
  petrol: {
    label: 'Petrol',
    allowedUnits: ['litres'],
    defaultUnit: 'litres',
    unitHelp: 'Measured in litres used for light machinery or small generators.',
  },
  lpg: {
    label: 'LPG',
    allowedUnits: ['kg', 'litres'],
    defaultUnit: 'kg',
    unitHelp: 'Measured in kilograms (cylinder weight) or litres (bulk tank).',
  },
  other: {
    label: 'Other energy carrier',
    allowedUnits: ['kg', 'litres', 'kWh', 'other_units'],
    defaultUnit: 'kg',
    unitHelp: 'Select the unit matching your fuel receipt (such as biomass kg).',
  },
};

export const ENERGY_UNIT_LABELS: Record<EnergyUnit, string> = {
  kWh: 'kWh',
  litres: 'litres',
  kg: 'kg',
  other_units: 'units',
};

export const OPERATIONAL_STAGE_LABELS: Record<OperationalStage, string> = {
  production: 'Production',
  cold_storage: 'Cold storage',
  drying_heating: 'Drying & heating',
  facility_general: 'Facility general',
  other: 'Other stage',
};

export const EVIDENCE_STATUS_META: Record<
  OperationalEvidenceStatus,
  {
    label: string;
    hint: string;
    textClass: string;
    surfaceClass: string;
    borderClass: string;
  }
> = {
  recorded: {
    label: 'Recorded',
    hint: 'Logged directly from routine operational scale or meter readings.',
    textClass: 'text-[#174B3A]',
    surfaceClass: 'bg-[#E9EFE8]',
    borderClass: 'border-[#347C65]/40',
  },
  supported_by_evidence: {
    label: 'Supported by evidence',
    hint: 'References an attached slip, invoice, or photo; documents do not automatically verify a business claim.',
    textClass: 'text-[#174B3A]',
    surfaceClass: 'bg-[#E9EFE8]',
    borderClass: 'border-[#174B3A]/45',
  },
  self_reported: {
    label: 'Self-reported',
    hint: 'Entered by supervisors or team members without an external receipt attached.',
    textClass: 'text-[#202B27]',
    surfaceClass: 'bg-[#F7F6F0]',
    borderClass: 'border-[#DDE3DD]',
  },
  estimated: {
    label: 'Estimated',
    hint: 'Approximated across missing readings or partial intervals rather than directly measured.',
    textClass: 'text-[#6E4B0A]',
    surfaceClass: 'bg-[#FDF7EA]',
    borderClass: 'border-[#E9D3A3]',
  },
  awaiting_confirmation: {
    label: 'Awaiting confirmation',
    hint: 'Entered as a working note and pending supervisor or document check.',
    textClass: 'text-[#8F3824]',
    surfaceClass: 'bg-[#FBF0ED]',
    borderClass: 'border-[#C96C55]/45',
  },
};

export function formatOptionalQuantity(
  value: number | null | undefined,
  unitLabel: string,
): string {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return 'Not recorded';
  }
  return `${value.toLocaleString('en-NG', { maximumFractionDigits: 2 })} ${unitLabel}`;
}

export function formatNgnAmount(value: number | null | undefined): string {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return 'Not recorded';
  }
  return `NGN ${value.toLocaleString('en-NG', { maximumFractionDigits: 0 })}`;
}

export function validatePositiveNumber(
  raw: string,
  requiredMessage: string,
  invalidMessage: string,
  allowZero = false,
): { valid: boolean; value: number | null; error?: string } {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { valid: false, value: null, error: requiredMessage };
  }
  const parsed = Number(trimmed);
  if (!Number.isFinite(parsed) || (allowZero ? parsed < 0 : parsed <= 0)) {
    return { valid: false, value: null, error: invalidMessage };
  }
  return { valid: true, value: parsed };
}

export function validateProductionBatchStep(
  step: 'info' | 'materials' | 'output' | 'losses' | 'review',
  draft: {
    skuCode: string;
    productName: string;
    productionDate: string;
    batchReference: string;
    materialsUsed: Array<{ materialName: string; quantityRaw: string; unit: MassUnit }>;
    saleableOutputRaw: string;
    status: string;
    byProducts: Array<{ description: string; quantityRaw: string }>;
    losses: Array<{ description: string; quantityRaw: string }>;
    evidenceStatus: OperationalEvidenceStatus;
    evidenceReference: string;
  },
): Record<string, string> {
  const errors: Record<string, string> = {};

  if (step === 'info' || step === 'review') {
    if (!draft.skuCode.trim() && !draft.productName.trim()) {
      errors.skuCode = 'Select a product or SKU to continue.';
    }
    if (!draft.productionDate.trim()) {
      errors.productionDate = 'Add the production date to continue.';
    }
    if (!draft.batchReference.trim()) {
      errors.batchReference = 'Enter a batch or reference number to track this run.';
    }
  }

  if (step === 'materials' || step === 'review') {
    if (draft.materialsUsed.length === 0) {
      errors.materials = 'Add at least one material used in this batch.';
    } else {
      draft.materialsUsed.forEach((row, index) => {
        if (!row.materialName.trim()) {
          errors[`material_name_${index}`] = 'Enter the name of the material used.';
        }
        const check = validatePositiveNumber(
          row.quantityRaw,
          'Enter the quantity used.',
          'Enter a valid quantity greater than zero using the selected unit.',
        );
        if (!check.valid && check.error) {
          errors[`material_qty_${index}`] = check.error;
        }
      });
    }
  }

  if (step === 'output' || step === 'review') {
    if (draft.status !== 'draft' || draft.saleableOutputRaw.trim() !== '') {
      const check = validatePositiveNumber(
        draft.saleableOutputRaw,
        'Enter the saleable finished output or save the batch as a draft.',
        'Enter a valid finished output quantity (0 or higher) using the selected unit.',
        true,
      );
      if (!check.valid && check.error) {
        errors.saleableOutput = check.error;
      }
    }
  }

  if (step === 'losses' || step === 'review') {
    draft.byProducts.forEach((bp, idx) => {
      if (bp.quantityRaw.trim() || bp.description.trim()) {
        if (!bp.description.trim()) {
          errors[`byproduct_desc_${idx}`] = 'Describe the by-product (for example, cassava peels or bran).';
        }
        const check = validatePositiveNumber(
          bp.quantityRaw,
          'Enter the by-product quantity.',
          'Enter a valid quantity (0 or higher) using the selected unit.',
          true,
        );
        if (!check.valid && check.error) {
          errors[`byproduct_qty_${idx}`] = check.error;
        }
      }
    });

    draft.losses.forEach((loss, idx) => {
      if (loss.quantityRaw.trim() || loss.description.trim()) {
        if (!loss.description.trim()) {
          errors[`loss_desc_${idx}`] = 'Add a short note describing what happened.';
        }
        const check = validatePositiveNumber(
          loss.quantityRaw,
          'Enter the loss quantity.',
          'Enter a valid quantity (0 or higher) using the selected unit.',
          true,
        );
        if (!check.valid && check.error) {
          errors[`loss_qty_${idx}`] = check.error;
        }
      }
    });
  }

  if (step === 'review') {
    if (
      draft.evidenceStatus === 'supported_by_evidence' &&
      !draft.evidenceReference.trim()
    ) {
      errors.evidenceReference =
        'Add the slip, ticket, or receipt reference when marking a batch as Supported by evidence.';
    }
  }

  return errors;
}

/**
 * Pure descriptive input vs output summary for review screens only.
 * Explicitly does NOT calculate backend yield rates or treat gaps as waste.
 */
export function summarizeEnteredBatchMasses(record: {
  materialsUsed: Array<{ quantity: number; unit: MassUnit }>;
  saleableOutput: { quantity: number | null; unit: MassUnit };
  byProducts: Array<{ quantity: number; unit: MassUnit }>;
  losses: Array<{ quantity: number; unit: MassUnit }>;
}): {
  allKgCompatible: boolean;
  totalMaterialsInputKg: number | null;
  saleableOutputKg: number | null;
  totalByProductsKg: number | null;
  totalRecordedLossesKg: number | null;
  unaccountedDifferenceKg: number | null;
} {
  const toKg = (qty: number, unit: MassUnit): number | null => {
    if (unit === 'kg') return qty;
    if (unit === 'tonnes') return qty * 1000;
    if (unit === 'bags_50kg') return qty * 50;
    if (unit === 'crates_25kg') return qty * 25;
    return null;
  };

  let inputKg = 0;
  for (const m of record.materialsUsed) {
    const converted = toKg(m.quantity, m.unit);
    if (converted === null) {
      return {
        allKgCompatible: false,
        totalMaterialsInputKg: null,
        saleableOutputKg: null,
        totalByProductsKg: null,
        totalRecordedLossesKg: null,
        unaccountedDifferenceKg: null,
      };
    }
    inputKg += converted;
  }

  const outKg =
    record.saleableOutput.quantity !== null
      ? toKg(record.saleableOutput.quantity, record.saleableOutput.unit)
      : null;

  let bpKg = 0;
  for (const bp of record.byProducts) {
    const converted = toKg(bp.quantity, bp.unit);
    if (converted !== null) bpKg += converted;
  }

  let lossKg = 0;
  for (const l of record.losses) {
    const converted = toKg(l.quantity, l.unit);
    if (converted !== null) lossKg += converted;
  }

  const accountedOut = (outKg ?? 0) + bpKg + lossKg;
  const diff = outKg !== null ? Number((inputKg - accountedOut).toFixed(2)) : null;

  return {
    allKgCompatible: true,
    totalMaterialsInputKg: Number(inputKg.toFixed(2)),
    saleableOutputKg: outKg !== null ? Number(outKg.toFixed(2)) : null,
    totalByProductsKg: Number(bpKg.toFixed(2)),
    totalRecordedLossesKg: Number(lossKg.toFixed(2)),
    unaccountedDifferenceKg: diff,
  };
}

export interface InventoryActionPayload {
  actionType: 'receipt' | 'transfer' | 'consumption' | 'adjustment' | 'spoilage';
  itemId?: string;
  materialName: string;
  category: MaterialCategory;
  quantity: number;
  unit: MassUnit;
  originLocation?: StorageLocationId;
  destinationLocation?: StorageLocationId;
  date: string;
  reference: string;
  reason?: string;
  notes?: string;
  evidenceStatus: OperationalEvidenceStatus;
  evidenceReference?: string;
  lossCategory?: 'inventory_spoilage' | 'quality_rejection';
  spoilageCause?: SpoilageCause;
  adjustmentDirection?: 'increase' | 'decrease';
  isDemoData: boolean;
}

export function deriveStockStatus(quantity: number | null, existingStatus?: StockStatus): StockStatus {
  if (quantity === null) return existingStatus ?? 'healthy';
  if (quantity <= 0) return 'empty';
  if (existingStatus === 'quarantined' || existingStatus === 'ageing_risk') {
    return existingStatus;
  }
  if (quantity <= 250) return 'low_stock';
  return 'healthy';
}

/**
 * Pure inventory transition enforcing:
 * - Transfers never create receipts and never double-count total inventory across locations.
 * - Movement ledger is strictly append-only (never overwrites history).
 */
export function applyInventoryAction(
  items: InventoryItem[],
  movements: InventoryMovement[],
  spoilageRecords: SpoilageRecord[],
  payload: InventoryActionPayload,
  ids: { movementId: string; newItemId: string; spoilageId: string; nowIso: string },
): {
  items: InventoryItem[];
  movements: InventoryMovement[];
  spoilageRecords: SpoilageRecord[];
  error?: string;
} {
  if (!payload.date.trim()) {
    return { items, movements, spoilageRecords, error: 'Add the movement date to continue.' };
  }
  if (!Number.isFinite(payload.quantity) || payload.quantity <= 0) {
    return {
      items,
      movements,
      spoilageRecords,
      error: 'Enter a valid quantity greater than zero using the selected unit.',
    };
  }
  if (!payload.reference.trim()) {
    return {
      items,
      movements,
      spoilageRecords,
      error: 'Add a slip, batch, or stock reference number.',
    };
  }

  const nextItems = items.map((item) => ({ ...item }));
  let nextSpoilage = spoilageRecords;

  if (payload.actionType === 'receipt') {
    const dest = payload.destinationLocation ?? 'dry_warehouse';
    const existingIdx = nextItems.findIndex(
      (i) =>
        (payload.itemId && i.id === payload.itemId) ||
        (i.materialName.toLowerCase() === payload.materialName.trim().toLowerCase() &&
          i.location === dest &&
          i.unit === payload.unit),
    );

    let targetItemId = ids.newItemId;
    if (existingIdx >= 0) {
      const current = nextItems[existingIdx];
      const nextQty = Number(((current.quantityOnHand ?? 0) + payload.quantity).toFixed(2));
      nextItems[existingIdx] = {
        ...current,
        quantityOnHand: nextQty,
        receiptDate: payload.date,
        supplierOrReference: payload.reference,
        stockStatus: deriveStockStatus(nextQty, current.stockStatus),
        evidenceStatus: payload.evidenceStatus,
      };
      targetItemId = current.id;
    } else {
      nextItems.unshift({
        id: ids.newItemId,
        materialName: payload.materialName.trim(),
        category: payload.category,
        quantityOnHand: payload.quantity,
        unit: payload.unit,
        location: dest,
        receiptDate: payload.date,
        supplierOrReference: payload.reference,
        stockStatus: deriveStockStatus(payload.quantity),
        evidenceStatus: payload.evidenceStatus,
        notes: payload.notes,
        isDemoData: payload.isDemoData,
      });
    }

    const movement: InventoryMovement = {
      id: ids.movementId,
      movementType: 'receipt',
      inventoryItemId: targetItemId,
      materialName: payload.materialName.trim(),
      quantity: payload.quantity,
      unit: payload.unit,
      destinationLocation: dest,
      date: payload.date,
      reference: payload.reference.trim(),
      notes: payload.notes,
      evidenceStatus: payload.evidenceStatus,
      createdAt: ids.nowIso,
      isDemoData: payload.isDemoData,
    };

    return {
      items: nextItems,
      movements: [movement, ...movements],
      spoilageRecords: nextSpoilage,
    };
  }

  if (payload.actionType === 'transfer') {
    const sourceIdx = nextItems.findIndex((i) => i.id === payload.itemId);
    if (sourceIdx < 0) {
      return { items, movements, spoilageRecords, error: 'Select a stock item to transfer.' };
    }
    const source = nextItems[sourceIdx];
    const dest = payload.destinationLocation;
    if (!dest) {
      return { items, movements, spoilageRecords, error: 'Select a destination storage location.' };
    }
    if (dest === source.location) {
      return {
        items,
        movements,
        spoilageRecords,
        error: 'Choose a destination storage location that is different from the origin.',
      };
    }
    const available = source.quantityOnHand ?? 0;
    if (payload.quantity > available) {
      return {
        items,
        movements,
        spoilageRecords,
        error: `Transfer quantity exceeds the ${available} ${MASS_UNIT_LABELS[source.unit]} currently in ${STORAGE_LOCATION_LABELS[source.location]}.`,
      };
    }

    const remaining = Number((available - payload.quantity).toFixed(2));
    nextItems[sourceIdx] = {
      ...source,
      quantityOnHand: remaining,
      stockStatus: deriveStockStatus(remaining, source.stockStatus),
    };

    const destIdx = nextItems.findIndex(
      (i) =>
        i.materialName.toLowerCase() === source.materialName.toLowerCase() &&
        i.location === dest &&
        i.unit === source.unit,
    );

    if (destIdx >= 0) {
      const destItem = nextItems[destIdx];
      const nextDestQty = Number(((destItem.quantityOnHand ?? 0) + payload.quantity).toFixed(2));
      nextItems[destIdx] = {
        ...destItem,
        quantityOnHand: nextDestQty,
        stockStatus: deriveStockStatus(nextDestQty, destItem.stockStatus),
      };
    } else {
      nextItems.unshift({
        id: ids.newItemId,
        materialName: source.materialName,
        category: source.category,
        quantityOnHand: payload.quantity,
        unit: source.unit,
        location: dest,
        receiptDate: source.receiptDate,
        supplierOrReference: payload.reference.trim(),
        stockStatus: deriveStockStatus(payload.quantity),
        evidenceStatus: payload.evidenceStatus,
        notes: `Transferred from ${STORAGE_LOCATION_LABELS[source.location]}`,
        isDemoData: payload.isDemoData,
      });
    }

    const movement: InventoryMovement = {
      id: ids.movementId,
      movementType: 'transfer',
      inventoryItemId: source.id,
      materialName: source.materialName,
      quantity: payload.quantity,
      unit: source.unit,
      originLocation: source.location,
      destinationLocation: dest,
      date: payload.date,
      reference: payload.reference.trim(),
      notes: payload.notes,
      evidenceStatus: payload.evidenceStatus,
      createdAt: ids.nowIso,
      isDemoData: payload.isDemoData,
    };

    return {
      items: nextItems,
      movements: [movement, ...movements],
      spoilageRecords: nextSpoilage,
    };
  }

  // Consumption, adjustment, and spoilage act on a specific existing inventory item
  const targetIdx = nextItems.findIndex((i) => i.id === payload.itemId);
  if (targetIdx < 0) {
    return { items, movements, spoilageRecords, error: 'Select the affected inventory item.' };
  }
  const target = nextItems[targetIdx];
  const currentQty = target.quantityOnHand ?? 0;

  if (payload.actionType === 'adjustment' && !payload.reason?.trim()) {
    return {
      items,
      movements,
      spoilageRecords,
      error: 'Document the reason for this stock adjustment.',
    };
  }

  const isIncrease =
    payload.actionType === 'adjustment' && payload.adjustmentDirection === 'increase';

  if (!isIncrease && payload.quantity > currentQty) {
    return {
      items,
      movements,
      spoilageRecords,
      error: `Entered quantity exceeds the ${currentQty} ${MASS_UNIT_LABELS[target.unit]} currently on hand at ${STORAGE_LOCATION_LABELS[target.location]}.`,
    };
  }

  const nextQty = isIncrease
    ? Number((currentQty + payload.quantity).toFixed(2))
    : Number((currentQty - payload.quantity).toFixed(2));

  nextItems[targetIdx] = {
    ...target,
    quantityOnHand: nextQty,
    stockStatus: deriveStockStatus(nextQty, target.stockStatus),
  };

  const movement: InventoryMovement = {
    id: ids.movementId,
    movementType: payload.actionType,
    inventoryItemId: target.id,
    materialName: target.materialName,
    quantity: payload.quantity,
    unit: target.unit,
    originLocation: target.location,
    date: payload.date,
    reference: payload.reference.trim(),
    reason: payload.reason?.trim(),
    notes: payload.notes,
    evidenceStatus: payload.evidenceStatus,
    createdAt: ids.nowIso,
    isDemoData: payload.isDemoData,
  };

  if (payload.actionType === 'spoilage') {
    const newSpoilage: SpoilageRecord = {
      id: ids.spoilageId,
      inventoryItemId: target.id,
      affectedMaterial: target.materialName,
      quantitySpoiled: payload.quantity,
      unit: target.unit,
      location: target.location,
      dateIdentified: payload.date,
      lossCategory: payload.lossCategory ?? 'inventory_spoilage',
      cause: payload.spoilageCause ?? 'ambient_heat_delay',
      causeDetail: payload.reason?.trim(),
      notes: payload.notes,
      evidenceReference: payload.evidenceReference?.trim() || payload.reference.trim(),
      evidenceStatus: payload.evidenceStatus,
      createdAt: ids.nowIso,
      isDemoData: payload.isDemoData,
    };
    nextSpoilage = [newSpoilage, ...spoilageRecords];
  }

  return {
    items: nextItems,
    movements: [movement, ...movements],
    spoilageRecords: nextSpoilage,
  };
}

export function validateEnergyRecordInput(draft: {
  carrier: EnergyCarrier;
  carrierCustomLabel: string;
  quantityRaw: string;
  unit: EnergyUnit;
  reportingPeriodOrDate: string;
  operationalStage: OperationalStage;
  costNgnRaw: string;
  evidenceStatus: OperationalEvidenceStatus;
  evidenceReference: string;
}): Record<string, string> {
  const errors: Record<string, string> = {};
  const meta = ENERGY_CARRIER_META[draft.carrier];

  if (draft.carrier === 'other' && !draft.carrierCustomLabel.trim()) {
    errors.carrierCustomLabel = 'Specify the name of the energy carrier.';
  }
  if (!meta.allowedUnits.includes(draft.unit)) {
    errors.unit = `Select a valid unit for ${meta.label} (${meta.allowedUnits.join(' or ')}).`;
  }
  const qtyCheck = validatePositiveNumber(
    draft.quantityRaw,
    'Enter the quantity consumed to continue.',
    'Enter a valid quantity using the selected unit.',
    true,
  );
  if (!qtyCheck.valid && qtyCheck.error) {
    errors.quantity = qtyCheck.error;
  }
  if (!draft.reportingPeriodOrDate.trim()) {
    errors.reportingPeriodOrDate = 'Add the reporting date or period to continue.';
  }
  if (draft.costNgnRaw.trim()) {
    const costCheck = validatePositiveNumber(
      draft.costNgnRaw,
      '',
      'Enter a valid non-negative cost in NGN.',
      true,
    );
    if (!costCheck.valid && costCheck.error) {
      errors.costNgn = costCheck.error;
    }
  }
  if (
    draft.evidenceStatus === 'supported_by_evidence' &&
    !draft.evidenceReference.trim()
  ) {
    errors.evidenceReference =
      'Add a utility bill or fuel receipt reference for Supported by evidence.';
  }

  return errors;
}

export interface EnergyCarrierSummary {
  unit: EnergyUnit;
  totalQuantity: number;
  totalCostNgn: number | null;
  recordCount: number;
  carriersIncluded: string[];
}

/**
 * Summarizes energy records strictly grouped by compatible unit.
 * Never mixes kWh, litres, and kg without documented backend conversions.
 */
export function summarizeEnergyByUnit(
  records: EnergyRecord[],
): EnergyCarrierSummary[] {
  const groups = new Map<
    EnergyUnit,
    {
      totalQuantity: number;
      costSum: number;
      hasCost: boolean;
      recordCount: number;
      carriers: Set<string>;
    }
  >();

  for (const record of records) {
    if (record.quantity === null) continue;
    const entry = groups.get(record.unit) ?? {
      totalQuantity: 0,
      costSum: 0,
      hasCost: false,
      recordCount: 0,
      carriers: new Set<string>(),
    };
    entry.totalQuantity += record.quantity;
    entry.recordCount += 1;
    entry.carriers.add(
      record.carrier === 'other' && record.carrierCustomLabel
        ? record.carrierCustomLabel
        : ENERGY_CARRIER_META[record.carrier].label,
    );
    if (record.costNgn !== null) {
      entry.costSum += record.costNgn;
      entry.hasCost = true;
    }
    groups.set(record.unit, entry);
  }

  return Array.from(groups.entries()).map(([unit, data]) => ({
    unit,
    totalQuantity: Number(data.totalQuantity.toFixed(2)),
    totalCostNgn: data.hasCost ? Number(data.costSum.toFixed(0)) : null,
    recordCount: data.recordCount,
    carriersIncluded: Array.from(data.carriers),
  }));
}

export function filterProductionRecords(
  records: ProductionBatchRecord[],
  filters: { search: string; status: string; dateFrom: string; dateTo: string },
): ProductionBatchRecord[] {
  const q = filters.search.trim().toLowerCase();
  return records.filter((rec) => {
    if (filters.status !== 'all' && rec.status !== filters.status) {
      return false;
    }
    if (filters.dateFrom && rec.productionDate < filters.dateFrom) {
      return false;
    }
    if (filters.dateTo && rec.productionDate > filters.dateTo) {
      return false;
    }
    if (q) {
      const hay = `${rec.batchReference} ${rec.productName} ${rec.skuCode} ${rec.materialsUsed.map((m) => m.materialName).join(' ')} ${rec.evidenceReference ?? ''}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}
