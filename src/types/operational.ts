export type OperationalEvidenceStatus =
  | 'recorded'
  | 'self_reported'
  | 'supported_by_evidence'
  | 'estimated'
  | 'awaiting_confirmation';

export type MassUnit = 'kg' | 'tonnes' | 'bags_50kg' | 'crates_25kg';

export type StorageLocationId =
  | 'cold_room'
  | 'yard'
  | 'dry_warehouse'
  | 'dispatch_bay'
  | 'other';

export type MaterialCategory =
  | 'raw_produce'
  | 'packaging'
  | 'work_in_progress'
  | 'finished_goods';

export type StockStatus =
  | 'healthy'
  | 'low_stock'
  | 'ageing_risk'
  | 'quarantined'
  | 'empty';

export type MaterialLossCategory =
  | 'inventory_spoilage'
  | 'production_process_loss'
  | 'quality_rejection'
  | 'unavoidable_byproducts'
  | 'unexplained_material_difference';

export type ProductionRecordStatus = 'completed' | 'draft' | 'needs_review';

export interface ProductionMaterialInput {
  id: string;
  materialName: string;
  inventoryItemId?: string;
  quantity: number;
  unit: MassUnit;
}

export interface ProductionOutputEntry {
  quantity: number | null;
  unit: MassUnit;
  packCountNote?: string;
}

export interface ProductionByProductEntry {
  id: string;
  description: string;
  quantity: number;
  unit: MassUnit;
}

export interface ProductionLossEntry {
  id: string;
  category:
    | 'production_process_loss'
    | 'quality_rejection'
    | 'unexplained_material_difference';
  description: string;
  quantity: number;
  unit: MassUnit;
}

export interface ProductionBatchRecord {
  id: string;
  batchReference: string;
  skuCode: string;
  productName: string;
  productionDate: string;
  status: ProductionRecordStatus;
  materialsUsed: ProductionMaterialInput[];
  saleableOutput: ProductionOutputEntry;
  byProducts: ProductionByProductEntry[];
  losses: ProductionLossEntry[];
  evidenceStatus: OperationalEvidenceStatus;
  evidenceReference?: string;
  notes?: string;
  updatedAt: string;
  isDemoData: boolean;
}

export interface InventoryItem {
  id: string;
  materialName: string;
  category: MaterialCategory;
  quantityOnHand: number | null;
  unit: MassUnit;
  location: StorageLocationId;
  locationDetail?: string;
  receiptDate: string;
  supplierOrReference?: string;
  stockStatus: StockStatus;
  evidenceStatus: OperationalEvidenceStatus;
  notes?: string;
  isDemoData: boolean;
}

export type InventoryMovementType =
  | 'receipt'
  | 'transfer'
  | 'consumption'
  | 'adjustment'
  | 'spoilage';

export interface InventoryMovement {
  id: string;
  movementType: InventoryMovementType;
  inventoryItemId: string;
  materialName: string;
  quantity: number;
  unit: MassUnit;
  originLocation?: StorageLocationId;
  destinationLocation?: StorageLocationId;
  date: string;
  reference: string;
  reason?: string;
  notes?: string;
  evidenceStatus: OperationalEvidenceStatus;
  createdAt: string;
  isDemoData: boolean;
}

export type SpoilageCause =
  | 'ambient_heat_delay'
  | 'moisture_or_mould'
  | 'pest_damage'
  | 'transit_bruising'
  | 'cold_room_outage'
  | 'expired_shelf_life'
  | 'other';

export interface SpoilageRecord {
  id: string;
  inventoryItemId?: string;
  affectedMaterial: string;
  quantitySpoiled: number;
  unit: MassUnit;
  location: StorageLocationId;
  dateIdentified: string;
  lossCategory: 'inventory_spoilage' | 'quality_rejection';
  cause: SpoilageCause;
  causeDetail?: string;
  notes?: string;
  evidenceReference?: string;
  evidenceStatus: OperationalEvidenceStatus;
  createdAt: string;
  isDemoData: boolean;
}

export type EnergyCarrier =
  | 'grid_electricity'
  | 'generator_electricity'
  | 'diesel'
  | 'petrol'
  | 'lpg'
  | 'other';

export type EnergyUnit = 'kWh' | 'litres' | 'kg' | 'other_units';

export type OperationalStage =
  | 'production'
  | 'cold_storage'
  | 'drying_heating'
  | 'facility_general'
  | 'other';

export interface EnergyRecord {
  id: string;
  carrier: EnergyCarrier;
  carrierCustomLabel?: string;
  quantity: number | null;
  unit: EnergyUnit;
  reportingPeriodOrDate: string;
  operationalStage: OperationalStage;
  meterOrReference?: string;
  costNgn: number | null;
  evidenceStatus: OperationalEvidenceStatus;
  evidenceReference?: string;
  notes?: string;
  createdAt: string;
  isDemoData: boolean;
}

export type CsvDatasetType = 'production' | 'inventory' | 'energy';

export interface CsvFieldDefinition {
  key: string;
  label: string;
  required: boolean;
  expectedType: 'text' | 'date' | 'number' | 'enum';
  hint: string;
  allowedValues?: string[];
}

export interface CsvValidatedRow {
  rowNumber: number;
  raw: Record<string, string>;
  mapped: Record<string, string>;
  errors: string[];
  warnings: string[];
  isDuplicate: boolean;
  included: boolean;
}

export interface CsvImportPreviewResult {
  datasetType: CsvDatasetType;
  fileName: string;
  headers: string[];
  rawRowCount: number;
  columnMappings: Record<string, string>;
  rows: CsvValidatedRow[];
  validCount: number;
  errorCount: number;
  warningCount: number;
  duplicateCount: number;
}

export interface CsvImportCommitSummary {
  datasetType: CsvDatasetType;
  fileName: string;
  importedCount: number;
  skippedCount: number;
  warningRowsImported: number;
  committedAt: string;
  isDemoOnly: true;
}

export interface ProductSkuOption {
  skuCode: string;
  productName: string;
  defaultOutputUnit: MassUnit;
  commonMaterials: string[];
}
