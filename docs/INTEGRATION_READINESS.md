# Root Score Intelligence — Frontend Integration Readiness Guide

**Scope:** Frontend-to-backend integration handoff for Task 5.  
**Important boundary:** This document inventories existing TypeScript contracts, conceptual persistence operations, file storage needs, conceptual API capability areas, and downstream analytical engine dependencies. It intentionally **does not** propose PostgreSQL table schemas/DDL, final REST/RPC URL paths, or HTTP JSON wire payloads—those remain owned by backend engineering.

---

## 1. Existing Frontend Data Models

All frontend domain models live in TypeScript modules under `src/types/`:

### 1.1 Operational Ingestion & Logbook Models (`src/types/operational.ts`)
- **Evidence classification (`OperationalEvidenceStatus`):** 5-tier frontend status used across production, inventory, spoilage, and energy inputs:
  - `'supported_by_evidence'` | `'recorded'` | `'self_reported'` | `'estimated'` | `'awaiting_confirmation'`
- **Units & locations:**
  - `MassUnit`: `'kg' | 'tonnes' | 'bags_50kg' | 'crates_25kg'`
  - `StorageLocationId`: `'cold_room' | 'yard' | 'dry_warehouse' | 'dispatch_bay' | 'other'`
  - `MaterialCategory`: `'raw_produce' | 'packaging' | 'work_in_progress' | 'finished_goods'`
  - `StockStatus`: `'healthy' | 'low_stock' | 'ageing_risk' | 'quarantined' | 'empty'`
  - `MaterialLossCategory`: `'inventory_spoilage' | 'production_process_loss' | 'quality_rejection' | 'unavoidable_byproducts' | 'unexplained_material_difference'`
- **Production (`ProductionBatchRecord`):** `id`, `batchReference`, `skuCode`, `productName`, `productionDate`, `status` (`'completed' | 'draft' | 'needs_review'`), `materialsUsed` (`ProductionMaterialInput[]` optionally linked to `inventoryItemId`), `saleableOutput` (`quantity: number | null`, `unit`, `packCountNote`), `byProducts` (`ProductionByProductEntry[]`), `losses` (`ProductionLossEntry[]`), `evidenceStatus`, `evidenceReference`, `notes`, `updatedAt`, `isDemoData`.
- **Inventory & Spoilage (`InventoryItem`, `InventoryMovement`, `SpoilageRecord`):**
  - `InventoryItem`: current lot metadata (`materialName`, `category`, `quantityOnHand: number | null`, `unit`, `location`, `receiptDate`, `supplierOrReference`, `stockStatus`, `evidenceStatus`, `notes`).
  - `InventoryMovement`: append-only ledger model (`movementType: 'receipt' | 'transfer' | 'consumption' | 'adjustment' | 'spoilage'`, `inventoryItemId`, `quantity`, `unit`, `originLocation`, `destinationLocation`, `date`, `reference`, `reason`, `evidenceStatus`, `createdAt`).
  - `SpoilageRecord`: explicit spoilage/rejection capture (`inventoryItemId`, `affectedMaterial`, `quantitySpoiled`, `unit`, `location`, `dateIdentified`, `lossCategory: 'inventory_spoilage' | 'quality_rejection'`, `cause: SpoilageCause`, `evidenceReference`, `evidenceStatus`, `createdAt`).
- **Energy (`EnergyRecord`):** `carrier: EnergyCarrier` (`'grid_electricity' | 'generator_electricity' | 'diesel' | 'petrol' | 'lpg' | 'other'`), `quantity: number | null`, `unit: EnergyUnit` (`'kWh' | 'litres' | 'kg' | 'other_units'`), `reportingPeriodOrDate`, `operationalStage: OperationalStage`, `meterOrReference`, `costNgn: number | null`, `evidenceStatus`, `evidenceReference`, `notes`, `createdAt`.
- **CSV Import (`CsvDatasetType`, `CsvFieldDefinition`, `CsvValidatedRow`, `CsvImportPreviewResult`, `CsvImportCommitSummary`):** client-side parse/mapping/validation preview types (`'production' | 'inventory' | 'energy'`) with explicit `isDemoOnly: true` commit summary flag until backend ingestion replaces local commit.
- **Catalog (`ProductSkuOption`):** `skuCode`, `productName`, `defaultOutputUnit`, `commonMaterials`.

### 1.2 Executive Dashboard & Readiness Models (`src/types/dashboard.ts`)
- **Workspace & Readiness State:**
  - `DataViewMode`: `'awaiting_data' | 'illustrative_demo'`
  - `WorkflowReadinessState`: `'no_data' | 'some_data' | 'incomplete_data' | 'awaiting_confirmation' | 'sufficient_for_analysis' | 'analysis_not_available'`
  - `EvidenceClassification`: `'documented' | 'self_reported' | 'estimated'` (plus 5-tier `OperationalEvidenceCounts`: `supportedByEvidence`, `recorded`, `selfReported`, `estimated`, `awaitingConfirmation`)
  - `DataReadinessSummary`, `ReadinessStreamItem`, `AnalysisReadinessSummaryItem`
- **Analytical View Models (currently backend-pending in Clean Workspace / live capture):**
  - `ResourcePerformanceMetric` (`avoidable_loss_rate`, `production_yield`, `inventory_spoilage_rate`, `energy_intensity`)
  - `ResourceFlowModel` & `ResourceFlowCategory` (8 canonical mass-balance categories)
  - `OperationalInsight`, `InvestmentSummary`, `InvestmentScenarioRow`, `RecentActivityEntry`
  - `ExecutiveDashboardPayload` (combines `mode`, period metadata, `hasLiveOperationalRecords`, `readiness`, `metrics`, `resourceFlow`, `insights`, `investment`, `recentActivity`).

### 1.3 Workspace Foundation Models (`src/types/foundation.ts`)
- `WorkspaceIdentity` (`workspaceReferenceId`, `businessName`, `sectorLabel`, `locationLabel`, `workspaceStateLabel`)
- `UserProfileSummary` (`fullName`, `roleTitle`, `email`, `initials`)
- `ReportingPeriodOption` (`id`, `label`, `rangeLabel`, `statusNote`)
- `NavSection`, `NavItem`, `ModulePlaceholderSpec`, `DataCoverageStream`, `IndicatorSlot`.

---

## 2. Existing Frontend Service Interfaces

The UI talks exclusively through three typed service boundaries so backend adapters can replace in-memory implementations without rewriting React pages:

1. **`OperationalDataService` (`src/services/operationalContracts.ts`)**
   - Implemented locally by `MockOperationalDataService` (`src/services/operationalMockService.ts`) and consumed via `useOperationalWorkspace(urlDemo)` in `src/hooks/useOperationalWorkspace.ts`.
   - Methods: `getSnapshot()`, `subscribe(listener)`, `setMode(mode, options)`, `resetDemoDataset()`, `createProductionRecord(input)`, `updateProductionRecord(id, input)`, `deleteProductionRecord(id)`, `executeInventoryAction(payload)`, `createEnergyRecord(input)`, `deleteEnergyRecord(id)`, `previewCsvImport(...)`, `commitCsvImport(preview)`.
2. **`ExecutiveDashboardService` (`src/services/dashboardService.ts`)**
   - Implemented locally by `LocalExecutiveDashboardAdapter`.
   - Method: `getDashboardData(periodId: string, mode: DataViewMode, operationalSnapshot?: OperationalWorkspaceSnapshot): ExecutiveDashboardPayload`.
   - When `operationalSnapshot` is supplied in `'awaiting_data'` mode, `buildLiveWorkspaceDashboardPayload` derives readiness, 5-tier evidence counts, validation issues, and chronological logbook activity directly from `src/utils/workspaceReadiness.ts`, while keeping all analytical KPIs (`--`) and `analysisReadiness` marked `Analysis not yet available`.
3. **`WorkspaceFoundationService` (`src/services/contracts.ts`)**
   - Implemented locally by `workspaceService` (`src/services/workspaceService.ts`).
   - Methods: `getOverviewFoundation(periodId?)`, `getModulePlaceholder(moduleId)`.

---

## 3. Fields & Semantic Rules Needing Backend Confirmation

1. **Pending Canonical Identifiers (`src/terminology/dictionary.ts`):**
   - Every entry in `TERMINOLOGY_DICTIONARY` currently carries `backendIdentifier: 'Awaiting technical confirmation'`. Backend engineering must confirm canonical field names for metrics, 8 mass-balance categories, evidence classifications, investment outputs, and operational intake fields.
2. **Evidence Tier Mapping (`OperationalEvidenceStatus` vs `EvidenceClassification`):**
   - Frontend operational forms capture 5 statuses (`supported_by_evidence`, `recorded`, `self_reported`, `estimated`, `awaiting_confirmation`), whereas dashboard summary types currently group into 3 (`documented`, `self_reported`, `estimated`). Confirm whether backend stores all 5 statuses natively or normalizes them with a separate confirmation/review flag.
3. **Reporting Period Filtering Semantics:**
   - Currently `REPORTING_PERIOD_OPTIONS` (`q4-2026`, `q3-2026`, `fy-2026`) filter dashboard metadata labels, while in-memory operational lists hold unpartitioned workspace records. Confirm how `productionDate`, `InventoryMovement.date`, `SpoilageRecord.dateIdentified`, and `EnergyRecord.reportingPeriodOrDate` (which allows monthly strings or ISO dates) map onto selectable reporting periods.
4. **Mass Unit & Energy Unit Normalization Factors:**
   - Frontend intentionally separates `kg`, `tonnes`, `bags_50kg`, `crates_25kg` (never assuming uniform bag/crate weights across crops) and keeps `kWh`, `litres`, `kg`, `other_units` unmerged. Backend must confirm SKU-specific conversion weights and calorific/density factors.
5. **Facility Profile & Monetary Baselines:**
   - `WorkspaceIdentity` (`Ogun Valley Agro-Processing Ltd.`) and `UserProfileSummary` currently use placeholder preview data (`src/data/workspacePreview.ts`). Confirm required facility metadata, raw-material unit cost inputs, and NGN valuation rules needed before spoilage valuation or investment appraisals can run.
6. **Inventory-to-Batch Consumption Coupling:**
   - `ProductionMaterialInput` includes an optional `inventoryItemId`, and `InventoryMovement` tracks `'consumption'` separately. Confirm whether saving a completed production batch should automatically generate backend consumption movements or reconcile separately.

---

## 4. Operations Requiring Backend Persistence

In Task 5, operational mutations live only in browser memory (`MockOperationalDataService`) and reset on full page reload. Production integration requires durable persistence for:

- **Production Batches:** Create, update (e.g., transitioning `draft` -> `completed` or `needs_review`), delete/void with audit trail, and status/confirmation transitions.
- **Inventory Ledger & Balances:** Create new stock lots, record append-only `receipt`, `transfer`, `consumption`, `adjustment`, and `spoilage` movements atomically with stock balance updates, and preserve location transfers as non-duplicating relocations.
- **Spoilage & Quality Rejections:** Persist `SpoilageRecord` entries with distinct `lossCategory` (`inventory_spoilage` vs `quality_rejection`), root-cause tags, and explicit distinction between unlogged spoilage (`null` / absent) and confirmed zero spoilage (`0 kg`).
- **Energy Records:** Persist carrier, operational stage, unit, quantity (`number | null`), NGN cost (`number | null`), meter reference, and evidence tier.
- **CSV Import Batches:** Persist import batch provenance, row-level validation/warning flags, duplicate detection against historical records, and user confirmation audit logs.
- **Workspace Management:** Persist business profile (`WorkspaceIdentity`), SKU catalog (`ProductSkuOption[]`), facility locations, team roles/permissions (`TeamPage`), and workspace settings (`SettingsPage`).

---

## 5. File Storage Requirements

Currently `evidenceReference` and CSV uploads use text references or browser-in-memory file reading. Production workflows require object/document storage linked to records for:

- **Supporting Operational Evidence:** Weighbridge tickets, raw-material receiving slips, packing tallies, vendor/feedstock invoices, utility (DisCo) electricity bills, diesel/LPG purchase receipts, and generator run-hour logs (PDF, JPG/PNG).
- **Spoilage & Quality Proof:** Timestamped disposal slips and visual inspection photos linked to `SpoilageRecord` or `ProductionLossEntry`.
- **Uploaded CSV Spreadsheets:** Original raw CSV files retained alongside `CsvImportCommitSummary` for auditability and re-validation.
- **Generated Export Packs:** Server-rendered PDF and CSV summary packs produced by the future Reports module.

---

## 6. Conceptual API Contract Areas

Without prescribing URL routes, HTTP verbs, or payload schemas, backend integration requires capabilities across seven logical service areas:

1. **Workspace, Facility & Team Management:** Load/update business identity, reporting periods, SKU definitions, storage locations, user memberships, and role-based access rules.
2. **Operational Production Capture:** List, filter by reporting period, create, update, confirm, and archive production batch records (`completed`, `draft`, `needs_review`).
3. **Inventory Ledger & Spoilage Logging:** Query current stock lots, submit atomic stock actions (receipt, transfer, consumption, adjustment, spoilage), and maintain full movement history.
4. **Energy & Fuel Logging:** Query and submit period/daily energy records grouped by carrier, unit, and operational stage.
5. **Bulk CSV Validation & Ingestion:** Server-side parsing, schema mapping, historical duplicate detection, and atomic batch commit.
6. **Data Readiness & Executive Summary:** Aggregate stream completeness, 6-state readiness status (`no_data` through `sufficient_for_analysis`), evidence tier breakdown, validation attention queue, and logbook activity timeline per reporting period.
7. **Analytical Intelligence & Reporting:** Trigger/retrieve computed resource performance metrics, 8-category mass-balance flows, pattern insights, investment scenario appraisals, and exportable report packs.

---

## 7. Future Engine Output Dependencies

All frontend modules currently forbid client-side analytical estimation and wait for these backend engine outputs:

1. **Material Balance & Yield Engine (`Overview` & `/app/performance`):**
   - Inputs needed: confirmed `ProductionBatchRecord` inputs/outputs/by-products/losses + `InventoryMovement` & `SpoilageRecord` logs for the period + SKU conversion rules.
   - Required outputs: authoritative `Production Yield (%)`, `Avoidable Material Loss Rate (%)`, and the reconciled 8-category mass-balance breakdown (`defined_input`, `added_inputs`, `saleable_output`, `unavoidable_byproducts`, `avoidable_waste`, `production_spoilage`, `inventory_spoilage`, `unexplained_difference`—never merging unavoidable by-products or unexplained differences into avoidable waste).
2. **Inventory Spoilage Valuation Engine (`/app/inventory` & `/app/performance`):**
   - Inputs needed: `InventoryItem` stock quantities, `SpoilageRecord` mass and cause tags, unit purchase/commodity costs.
   - Required outputs: `Inventory Spoilage Rate (%)`, NGN cost of spoiled stock, and eligible baseline loss pool for cold-storage or handling upgrades.
3. **Energy Conversion & Intensity Engine (`/app/energy` & `/app/performance`):**
   - Inputs needed: `EnergyRecord` quantities across `kWh`, `litres`, and `kg` + confirmed saleable finished output tonnes.
   - Required outputs: calorific kWh-equivalent conversion, grid vs backup fuel split, NGN energy spend per tonne, and `Energy Intensity (kWh / tonne output)`.
4. **Investment Appraisal & Sensitivity Engine (`/app/investments`):**
   - Inputs needed: verified baseline loss/energy costs + proposed upgrade CapEx, annual O&M, expected reduction assumptions, and financing terms (principal, tenor, interest rate).
   - Required outputs: Gross & Net Projected Annual Savings, `Savings Coverage Ratio (SCR)` (explicitly distinct from whole-business DSCR and never a credit score), `Net Present Value (NPV)`, `Payback Period`, and Base vs Conservative Downside scenarios.
5. **Readiness Gatekeeper & Report Pack Compiler (`/app` & `/app/reports`):**
   - Inputs needed: period completeness flags, evidence tier mix, and outputs from Engines 1–4.
   - Required outputs: authoritative promotion from `'some_data'` / `'incomplete_data'` / `'awaiting_confirmation'` to `'sufficient_for_analysis'` per analytical capability, plus traceable management and financier disclosure packs.
