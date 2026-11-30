import { useEffect, useState, type ChangeEvent } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  Upload,
  X,
} from 'lucide-react';
import type { OperationalDataService } from '../../services/operationalContracts';
import type {
  CsvDatasetType,
  CsvImportCommitSummary,
  CsvImportPreviewResult,
} from '../../types/operational';
import {
  CSV_DATASET_FIELDS,
  buildSampleCsvTemplate,
} from '../../utils/csvImport';
import { AlertBanner } from '../ui/AlertBanner';
import { FormField, SelectInput } from '../ui/FormElements';
import { AnimatedModalShell } from '../ui/MotionPrimitives';

interface CsvImportModalProps {
  open: boolean;
  defaultDataset: CsvDatasetType;
  service: OperationalDataService;
  onClose: () => void;
}

type ImportStage = 'select' | 'map' | 'validate' | 'confirm' | 'summary';

const DATASET_LABELS: Record<CsvDatasetType, string> = {
  production: 'Production batches',
  inventory: 'Inventory receipts',
  energy: 'Energy consumption records',
};

const SAMPLE_WITH_ISSUES_CSV: Record<CsvDatasetType, string> = {
  production: [
    'Batch Code,Run Date,SKU Product,Main Crop,Input Kg,Finished Kg,Peels Kg,Waste Kg,Evidence Status,Slip Ref',
    'B-2026-125,2026-11-27,High-Quality Cassava Flour (HQCF),Fresh Cassava Tubers (TMS 419),2600,1920,510,72,supported_by_evidence,WB-2026-901',
    'B-2026-118,2026-11-24,High-Quality Cassava Flour (HQCF),Fresh Cassava Tubers (TMS 419),2800,2040,560,95,recorded,WB-2026-879',
    'B-2026-126,27/11/2026,Roasted White Garri,Fresh Cassava Tubers (TMS 419),-150,900,210,30,self_reported,SHIFT-44',
    'B-2026-127,2026-11-28,Roasted White Garri,Fresh Cassava Tubers (TMS 419),1750,,,,awaiting_confirmation,SHIFT-45',
  ].join('\n'),
  inventory: [
    'Material,Category,Qty,Unit,Storage Area,Arrival Date,Waybill Ref,Evidence Status',
    'Fresh Cassava Tubers (TMS 419),raw_produce,2400,kg,yard,2026-11-27,Odeda Co-op WB-905,supported_by_evidence',
    'Fresh Unripe Plantain Bunches,raw_produce,780,kg,cold_room,2026-11-26,Ijebu Farm CR-120,recorded',
    'Dried Yellow Maize Grain,raw_produce,-40,kg,dry_warehouse,26-11-2026,Invalid Row,self_reported',
  ].join('\n'),
  energy: [
    'Energy Source,Quantity,Unit,Date,Stage,Cost NGN,Meter Ref,Evidence Status',
    'grid_electricity,510,kWh,2026-11-27,production,114750,IBEDC-MTR-4401,supported_by_evidence',
    'diesel,140,kWh,2026-11-27,cold_storage,203000,Unit mismatch test,recorded',
    'lpg,140,kg,2026-11-26,drying_heating,189000,LPG-DEL-099,recorded',
  ].join('\n'),
};

export function CsvImportModal({
  open,
  defaultDataset,
  service,
  onClose,
}: CsvImportModalProps) {
  const [stage, setStage] = useState<ImportStage>('select');
  const [datasetType, setDatasetType] = useState<CsvDatasetType>(defaultDataset);
  const [fileName, setFileName] = useState<string>('');
  const [csvText, setCsvText] = useState<string>('');
  const [parseError, setParseError] = useState<string | null>(null);
  const [preview, setPreview] = useState<CsvImportPreviewResult | null>(null);
  const [summary, setSummary] = useState<CsvImportCommitSummary | null>(null);

  useEffect(() => {
    if (!open) return;
    setDatasetType(defaultDataset);
    setStage('select');
    setFileName('');
    setCsvText('');
    setParseError(null);
    setPreview(null);
    setSummary(null);
  }, [open, defaultDataset]);

  const fields = CSV_DATASET_FIELDS[datasetType];

  const loadCsvContent = (name: string, content: string, nextDataset = datasetType) => {
    const result = service.previewCsvImport({
      datasetType: nextDataset,
      fileName: name,
      csvText: content,
    });

    if (result.headers.length === 0 || result.rawRowCount === 0) {
      setParseError(
        'This file has no data rows. Check that the first row has column headings and at least one record below it.',
      );
      return;
    }

    setParseError(null);
    setFileName(name);
    setCsvText(content);
    setPreview(result);
    setStage('map');
  };

  const handleFileUpload = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.name.toLowerCase().endsWith('.csv') && file.type !== 'text/csv') {
      setParseError('Select a .csv spreadsheet file exported from Excel or Google Sheets.');
      return;
    }
    const text = await file.text();
    loadCsvContent(file.name, text);
  };

  const handleDownloadTemplate = () => {
    const template = buildSampleCsvTemplate(datasetType);
    const blob = new Blob([template], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `root-score-${datasetType}-template.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleMappingChange = (fieldKey: string, headerName: string) => {
    if (!preview) return;
    const nextMappings = { ...preview.columnMappings, [fieldKey]: headerName };
    const updated = service.previewCsvImport({
      datasetType,
      fileName,
      csvText,
      columnMappings: nextMappings,
    });
    setPreview(updated);
  };

  const handleToggleRowInclude = (rowNumber: number) => {
    if (!preview) return;
    setPreview({
      ...preview,
      rows: preview.rows.map((r) =>
        r.rowNumber === rowNumber && r.errors.length === 0
          ? { ...r, included: !r.included }
          : r,
      ),
    });
  };

  const handleConfirmImport = () => {
    if (!preview) return;
    const result = service.commitCsvImport(preview);
    setSummary(result);
    setStage('summary');
  };

  const selectedReadyCount =
    preview?.rows.filter((r) => r.included && r.errors.length === 0).length ?? 0;

  return (
    <AnimatedModalShell
      open={open}
      onClose={onClose}
      labelledBy="csv-import-modal-title"
      maxWidthClass="max-w-4xl"
    >
      <div className="flex min-h-0 flex-1 flex-col">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#DDE3DD] px-5 py-4 sm:px-6">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#347C65]">
              Spreadsheet Import &amp; Validation (Demo Preview)
            </p>
            <h2
              id="csv-import-modal-title"
              className="mt-0.5 text-base font-semibold text-[#174B3A] sm:text-lg"
            >
              Import {DATASET_LABELS[datasetType]} from CSV
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close CSV import dialog"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-[#65736C] hover:bg-[#E9EFE8] hover:text-[#174B3A]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Stepper Bar */}
        <div className="border-b border-[#DDE3DD] bg-[#F7F6F0] px-5 py-2.5 sm:px-6">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
            {[
              { id: 'select', label: '1. Select CSV' },
              { id: 'map', label: '2. Map columns' },
              { id: 'validate', label: '3. Review errors & warnings' },
              { id: 'confirm', label: '4. Confirm' },
              { id: 'summary', label: '5. Summary' },
            ].map((item) => {
              const active = stage === item.id;
              return (
                <span
                  key={item.id}
                  className={
                    active
                      ? 'font-semibold text-[#174B3A]'
                      : 'text-[#65736C]'
                  }
                >
                  {item.label}
                </span>
              );
            })}
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5 sm:px-6">
          {stage === 'select' ? (
            <div className="space-y-5">
              <AlertBanner tone="info" title="Demo CSV validation and preview">
                Files are checked directly in your browser and loaded into temporary
                demo workspace memory only. Nothing is uploaded or permanently saved
                to a backend server yet.
              </AlertBanner>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField
                  id="csv-dataset-type"
                  label="Which records are in this CSV?"
                  hint="Each dataset validates dates, units, and required fields differently."
                >
                  <SelectInput
                    id="csv-dataset-type"
                    value={datasetType}
                    onChange={(e) => setDatasetType(e.target.value as CsvDatasetType)}
                    options={[
                      { value: 'production', label: 'Production batches' },
                      { value: 'inventory', label: 'Inventory receipts' },
                      { value: 'energy', label: 'Energy consumption records' },
                    ]}
                  />
                </FormField>

                <div className="flex flex-col justify-end gap-2">
                  <button
                    type="button"
                    onClick={handleDownloadTemplate}
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-[#DDE3DD] bg-white px-4 text-xs font-semibold text-[#174B3A] transition-colors hover:border-[#347C65] hover:bg-[#E9EFE8]"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download sample {datasetType} template (.csv)</span>
                  </button>
                </div>
              </div>

              <div className="rounded-xl border border-dashed border-[#347C65]/45 bg-[#E9EFE8]/35 p-6 text-center">
                <FileSpreadsheet
                  className="mx-auto h-8 w-8 text-[#174B3A]"
                  aria-hidden="true"
                />
                <h3 className="mt-2.5 text-sm font-semibold text-[#202B27]">
                  Choose a UTF-8 CSV file from your computer
                </h3>
                <p className="mx-auto mt-1 max-w-lg text-xs leading-relaxed text-[#65736C]">
                  Supported format: comma-separated <code className="font-[family-name:var(--font-mono)]">.csv</code> with column headings in row 1 and ISO dates (<code className="font-[family-name:var(--font-mono)]">YYYY-MM-DD</code>). You can adjust column matching on the next step.
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
                  <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg bg-[#174B3A] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#347C65]">
                    <Upload className="h-4 w-4" aria-hidden="true" />
                    <span>Select CSV file</span>
                    <input
                      type="file"
                      accept=".csv,text/csv"
                      onChange={handleFileUpload}
                      className="sr-only"
                    />
                  </label>

                  <button
                    type="button"
                    onClick={() =>
                      loadCsvContent(
                        `sample-${datasetType}-with-checks.csv`,
                        SAMPLE_WITH_ISSUES_CSV[datasetType],
                      )
                    }
                    className="inline-flex h-10 items-center gap-2 rounded-lg border border-[#DDE3DD] bg-white px-4 text-xs font-semibold text-[#202B27] transition-colors hover:border-[#347C65] hover:bg-[#E9EFE8]"
                  >
                    <span>Try sample CSV (includes validation checks)</span>
                  </button>
                </div>

                {parseError ? (
                  <p role="alert" className="mt-3 text-xs font-medium text-[#8F3824]">
                    {parseError}
                  </p>
                ) : null}
              </div>

              <div className="rounded-lg border border-[#DDE3DD] bg-[#F7F6F0]/60 p-4">
                <p className="text-xs font-semibold text-[#202B27]">
                  Required &amp; optional fields for {DATASET_LABELS[datasetType]}
                </p>
                <div className="mt-2 grid grid-cols-1 gap-2 text-xs text-[#65736C] sm:grid-cols-2">
                  {fields.map((f) => (
                    <div key={f.key} className="flex items-start gap-2">
                      <span className="font-[family-name:var(--font-mono)] text-[11px] font-semibold text-[#174B3A]">
                        {f.required ? 'REQ' : 'OPT'}
                      </span>
                      <span>
                        <strong className="font-medium text-[#202B27]">{f.label}:</strong>{' '}
                        {f.hint}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : null}

          {stage === 'map' && preview ? (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#DDE3DD] bg-[#F7F6F0] px-4 py-3 text-xs">
                <div>
                  <span className="font-semibold text-[#202B27]">{preview.fileName}</span>
                  <span className="mx-2 text-[#65736C]" aria-hidden="true">
                    ·
                  </span>
                  <span className="font-[family-name:var(--font-mono)] text-[#65736C] tabular-nums">
                    {preview.headers.length} columns · {preview.rawRowCount} data rows
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setStage('select')}
                  className="font-semibold text-[#174B3A] hover:underline"
                >
                  Choose different file
                </button>
              </div>

              {/* Raw File Preview (first 3 rows) */}
              <div>
                <h3 className="text-xs font-semibold tracking-wide text-[#202B27]">
                  Uploaded file preview (first {Math.min(3, preview.rows.length)} rows)
                </h3>
                <div className="mt-2 overflow-x-auto rounded-lg border border-[#DDE3DD]">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#DDE3DD] bg-[#F7F6F0]">
                        {preview.headers.map((h) => (
                          <th
                            key={h}
                            className="px-3 py-2 font-semibold text-[#202B27] whitespace-nowrap"
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#DDE3DD] bg-white">
                      {preview.rows.slice(0, 3).map((r) => (
                        <tr key={r.rowNumber}>
                          {preview.headers.map((h) => (
                            <td
                              key={h}
                              className="px-3 py-2 text-[#65736C] whitespace-nowrap"
                            >
                              {r.raw[h] || '—'}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Column Mapping */}
              <div>
                <h3 className="text-xs font-semibold tracking-wide text-[#202B27]">
                  Match your spreadsheet columns to Root Score fields
                </h3>
                <p className="mt-0.5 text-xs text-[#65736C]">
                  Auto-matched columns appear below. Change any dropdown if your
                  spreadsheet uses a different heading.
                </p>

                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {fields.map((field) => (
                    <FormField
                      key={field.key}
                      id={`map-${field.key}`}
                      label={`${field.label}${field.required ? ' *' : ''}`}
                      hint={field.hint}
                    >
                      <SelectInput
                        id={`map-${field.key}`}
                        value={preview.columnMappings[field.key] ?? ''}
                        onChange={(e) => handleMappingChange(field.key, e.target.value)}
                        options={[
                          { value: '', label: '— Not mapped —' },
                          ...preview.headers.map((h) => ({ value: h, label: h })),
                        ]}
                      />
                    </FormField>
                  ))}
                </div>
              </div>
            </div>
          ) : null}

          {stage === 'validate' && preview ? (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div className="rounded-lg border border-[#DDE3DD] bg-[#E9EFE8]/60 p-3">
                  <p className="text-[11px] font-medium text-[#174B3A]">Ready rows</p>
                  <p className="mt-1 font-[family-name:var(--font-mono)] text-lg font-semibold text-[#174B3A] tabular-nums">
                    {preview.validCount}
                  </p>
                </div>
                <div className="rounded-lg border border-[#C96C55]/45 bg-[#FBF0ED] p-3">
                  <p className="text-[11px] font-medium text-[#8F3824]">Rows with errors</p>
                  <p className="mt-1 font-[family-name:var(--font-mono)] text-lg font-semibold text-[#8F3824] tabular-nums">
                    {preview.errorCount}
                  </p>
                </div>
                <div className="rounded-lg border border-[#E9D3A3] bg-[#FDF7EA] p-3">
                  <p className="text-[11px] font-medium text-[#6E4B0A]">Rows with warnings</p>
                  <p className="mt-1 font-[family-name:var(--font-mono)] text-lg font-semibold text-[#6E4B0A] tabular-nums">
                    {preview.warningCount}
                  </p>
                </div>
                <div className="rounded-lg border border-[#DDE3DD] bg-[#F7F6F0] p-3">
                  <p className="text-[11px] font-medium text-[#202B27]">Possible duplicates</p>
                  <p className="mt-1 font-[family-name:var(--font-mono)] text-lg font-semibold text-[#202B27] tabular-nums">
                    {preview.duplicateCount}
                  </p>
                </div>
              </div>

              {preview.errorCount > 0 ? (
                <AlertBanner tone="warning" title="Invalid rows will not be imported silently">
                  Rows with errors cannot be included until you fix your column mapping or
                  update your CSV file. You can proceed with only valid rows checked below,
                  or go back to adjust column mapping.
                </AlertBanner>
              ) : null}

              <div className="overflow-x-auto rounded-lg border border-[#DDE3DD]">
                <table className="w-full border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#DDE3DD] bg-[#F7F6F0]">
                      <th className="px-3 py-2.5 font-semibold text-[#202B27]">Import</th>
                      <th className="px-3 py-2.5 font-semibold text-[#202B27]">Row</th>
                      <th className="px-3 py-2.5 font-semibold text-[#202B27]">Key Summary</th>
                      <th className="px-3 py-2.5 font-semibold text-[#202B27]">
                        Validation Errors &amp; Warnings
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#DDE3DD] bg-white">
                    {preview.rows.map((row) => {
                      const hasErrors = row.errors.length > 0;
                      const summaryLabel =
                        datasetType === 'production'
                          ? `${row.mapped.batchReference || 'No ref'} · ${row.mapped.productName || 'No product'} · ${row.mapped.materialInputKg || '?'} kg`
                          : datasetType === 'inventory'
                            ? `${row.mapped.materialName || 'No material'} · ${row.mapped.quantityOnHand || '?'} ${row.mapped.unit || ''} · ${row.mapped.location || ''}`
                            : `${row.mapped.carrier || 'No carrier'} · ${row.mapped.quantity || '?'} ${row.mapped.unit || ''} · ${row.mapped.reportingPeriodOrDate || ''}`;

                      return (
                        <tr key={row.rowNumber} className="align-top">
                          <td className="px-3 py-2.5">
                            <input
                              type="checkbox"
                              aria-label={`Include row ${row.rowNumber}`}
                              checked={row.included && !hasErrors}
                              disabled={hasErrors}
                              onChange={() => handleToggleRowInclude(row.rowNumber)}
                              className="h-4 w-4 accent-[#174B3A]"
                            />
                          </td>
                          <td className="px-3 py-2.5 font-[family-name:var(--font-mono)] text-[#65736C] tabular-nums">
                            #{row.rowNumber}
                          </td>
                          <td className="px-3 py-2.5 font-medium text-[#202B27]">
                            {summaryLabel}
                          </td>
                          <td className="space-y-1 px-3 py-2.5">
                            {row.errors.map((err, idx) => (
                              <div
                                key={idx}
                                className="flex items-start gap-1.5 text-[#8F3824]"
                              >
                                <AlertCircle
                                  className="mt-0.5 h-3.5 w-3.5 shrink-0"
                                  aria-hidden="true"
                                />
                                <span>
                                  <strong>Error:</strong> {err}
                                </span>
                              </div>
                            ))}
                            {row.warnings.map((warn, idx) => (
                              <div
                                key={idx}
                                className="flex items-start gap-1.5 text-[#6E4B0A]"
                              >
                                <AlertTriangle
                                  className="mt-0.5 h-3.5 w-3.5 shrink-0"
                                  aria-hidden="true"
                                />
                                <span>
                                  <strong>Warning:</strong> {warn}
                                </span>
                              </div>
                            ))}
                            {!hasErrors && row.warnings.length === 0 ? (
                              <div className="flex items-center gap-1.5 text-[#174B3A]">
                                <CheckCircle2
                                  className="h-3.5 w-3.5 shrink-0"
                                  aria-hidden="true"
                                />
                                <span>Ready to import</span>
                              </div>
                            ) : null}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          ) : null}

          {stage === 'confirm' && preview ? (
            <div className="space-y-4">
              <AlertBanner tone="caution" title="Temporary demo import confirmation">
                Confirming loads {selectedReadyCount} selected row(s) into temporary
                in-memory workspace state so you can inspect and test workflows. This
                file has not been permanently saved to a backend database.
              </AlertBanner>

              <div className="rounded-xl border border-[#DDE3DD] bg-[#F7F6F0] p-4 text-xs text-[#202B27]">
                <dl className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <dt className="text-[#65736C]">Source file</dt>
                    <dd className="mt-0.5 font-semibold">{preview.fileName}</dd>
                  </div>
                  <div>
                    <dt className="text-[#65736C]">Target workspace area</dt>
                    <dd className="mt-0.5 font-semibold">{DATASET_LABELS[datasetType]}</dd>
                  </div>
                  <div>
                    <dt className="text-[#65736C]">Rows selected for demo import</dt>
                    <dd className="mt-0.5 font-[family-name:var(--font-mono)] font-semibold text-[#174B3A] tabular-nums">
                      {selectedReadyCount}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[#65736C]">Rows excluded or blocked by errors</dt>
                    <dd className="mt-0.5 font-[family-name:var(--font-mono)] font-semibold text-[#8F3824] tabular-nums">
                      {preview.rows.length - selectedReadyCount}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          ) : null}

          {stage === 'summary' && summary ? (
            <div className="space-y-4">
              <AlertBanner tone="success" title="Demo CSV preview import complete">
                Loaded {summary.importedCount} row(s) into temporary browser workspace
                memory. No records have been written to a backend PostgreSQL database.
              </AlertBanner>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-lg border border-[#DDE3DD] bg-white p-4">
                  <p className="text-xs text-[#65736C]">Rows loaded (demo only)</p>
                  <p className="mt-1 font-[family-name:var(--font-mono)] text-2xl font-semibold text-[#174B3A] tabular-nums">
                    {summary.importedCount}
                  </p>
                </div>
                <div className="rounded-lg border border-[#DDE3DD] bg-white p-4">
                  <p className="text-xs text-[#65736C]">Invalid or excluded rows skipped</p>
                  <p className="mt-1 font-[family-name:var(--font-mono)] text-2xl font-semibold text-[#8F3824] tabular-nums">
                    {summary.skippedCount}
                  </p>
                </div>
                <div className="rounded-lg border border-[#DDE3DD] bg-white p-4">
                  <p className="text-xs text-[#65736C]">Imported with warnings</p>
                  <p className="mt-1 font-[family-name:var(--font-mono)] text-2xl font-semibold text-[#6E4B0A] tabular-nums">
                    {summary.warningRowsImported}
                  </p>
                </div>
              </div>
            </div>
          ) : null}
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DDE3DD] bg-[#F7F6F0]/70 px-5 py-3.5 sm:px-6">
          <div>
            {stage === 'map' ? (
              <button
                type="button"
                onClick={() => setStage('select')}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#DDE3DD] bg-white px-3.5 text-xs font-semibold text-[#202B27] hover:bg-[#E9EFE8]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back</span>
              </button>
            ) : stage === 'validate' ? (
              <button
                type="button"
                onClick={() => setStage('map')}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#DDE3DD] bg-white px-3.5 text-xs font-semibold text-[#202B27] hover:bg-[#E9EFE8]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Edit Column Mapping</span>
              </button>
            ) : stage === 'confirm' ? (
              <button
                type="button"
                onClick={() => setStage('validate')}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#DDE3DD] bg-white px-3.5 text-xs font-semibold text-[#202B27] hover:bg-[#E9EFE8]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to Validation</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-9 items-center rounded-lg border border-[#DDE3DD] bg-white px-3.5 text-xs font-semibold text-[#202B27] hover:bg-[#E9EFE8]"
              >
                Close
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            {stage === 'map' ? (
              <button
                type="button"
                onClick={() => setStage('validate')}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#174B3A] px-4 text-xs font-semibold text-white hover:bg-[#347C65]"
              >
                <span>Validate Mapped Rows</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ) : null}

            {stage === 'validate' ? (
              <button
                type="button"
                disabled={selectedReadyCount === 0}
                onClick={() => setStage('confirm')}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#174B3A] px-4 text-xs font-semibold text-white hover:bg-[#347C65] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <span>Continue ({selectedReadyCount} ready)</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ) : null}

            {stage === 'confirm' ? (
              <button
                type="button"
                onClick={handleConfirmImport}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#174B3A] px-4 text-xs font-semibold text-white hover:bg-[#347C65]"
              >
                <span>Confirm Demo Import</span>
              </button>
            ) : null}

            {stage === 'summary' ? (
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#174B3A] px-4 text-xs font-semibold text-white hover:bg-[#347C65]"
              >
                <span>Done</span>
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </AnimatedModalShell>
  );
}
