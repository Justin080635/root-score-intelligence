import type {
  CsvDatasetType,
  CsvFieldDefinition,
  CsvImportPreviewResult,
  CsvValidatedRow,
} from '../types/operational';

export const CSV_DATASET_FIELDS: Record<CsvDatasetType, CsvFieldDefinition[]> = {
  production: [
    {
      key: 'batchReference',
      label: 'Batch / reference number',
      required: true,
      expectedType: 'text',
      hint: 'Unique batch code such as B-2026-114.',
    },
    {
      key: 'productionDate',
      label: 'Production date (YYYY-MM-DD)',
      required: true,
      expectedType: 'date',
      hint: 'ISO date format, e.g. 2026-11-18.',
    },
    {
      key: 'productName',
      label: 'Product / SKU name',
      required: true,
      expectedType: 'text',
      hint: 'Finished product name such as High-Quality Cassava Flour.',
    },
    {
      key: 'materialName',
      label: 'Primary material used',
      required: true,
      expectedType: 'text',
      hint: 'Main raw input crop or commodity.',
    },
    {
      key: 'materialInputKg',
      label: 'Material input quantity (kg)',
      required: true,
      expectedType: 'number',
      hint: 'Positive numeric weight in kg.',
    },
    {
      key: 'saleableOutputKg',
      label: 'Saleable finished output (kg)',
      required: false,
      expectedType: 'number',
      hint: 'Leave blank if batch is still in progress; never defaulted to zero.',
    },
    {
      key: 'byProductsKg',
      label: 'Unavoidable by-products (kg)',
      required: false,
      expectedType: 'number',
      hint: 'Peels, bran, or husks kept separate from waste.',
    },
    {
      key: 'processLossKg',
      label: 'Production process loss (kg)',
      required: false,
      expectedType: 'number',
      hint: 'Preventable line spillage or spoilage.',
    },
    {
      key: 'evidenceStatus',
      label: 'Evidence status',
      required: false,
      expectedType: 'enum',
      hint: 'recorded, self_reported, supported_by_evidence, estimated, or awaiting_confirmation.',
      allowedValues: [
        'recorded',
        'self_reported',
        'supported_by_evidence',
        'estimated',
        'awaiting_confirmation',
      ],
    },
    {
      key: 'evidenceReference',
      label: 'Reference / slip ID',
      required: false,
      expectedType: 'text',
      hint: 'Weighbridge ticket or shift sheet reference.',
    },
  ],
  inventory: [
    {
      key: 'materialName',
      label: 'Material name',
      required: true,
      expectedType: 'text',
      hint: 'Raw produce, packaging, or finished product name.',
    },
    {
      key: 'category',
      label: 'Material category',
      required: true,
      expectedType: 'enum',
      hint: 'raw_produce, packaging, work_in_progress, or finished_goods.',
      allowedValues: ['raw_produce', 'packaging', 'work_in_progress', 'finished_goods'],
    },
    {
      key: 'quantityOnHand',
      label: 'Quantity on hand',
      required: true,
      expectedType: 'number',
      hint: 'Non-negative quantity in the selected unit.',
    },
    {
      key: 'unit',
      label: 'Unit of measurement',
      required: true,
      expectedType: 'enum',
      hint: 'kg, tonnes, bags_50kg, or crates_25kg.',
      allowedValues: ['kg', 'tonnes', 'bags_50kg', 'crates_25kg'],
    },
    {
      key: 'location',
      label: 'Storage location',
      required: true,
      expectedType: 'enum',
      hint: 'cold_room, yard, dry_warehouse, dispatch_bay, or other.',
      allowedValues: ['cold_room', 'yard', 'dry_warehouse', 'dispatch_bay', 'other'],
    },
    {
      key: 'receiptDate',
      label: 'Receipt date (YYYY-MM-DD)',
      required: true,
      expectedType: 'date',
      hint: 'Date stock arrived at the location.',
    },
    {
      key: 'supplierOrReference',
      label: 'Supplier / receipt reference',
      required: false,
      expectedType: 'text',
      hint: 'Supplier name or waybill reference.',
    },
    {
      key: 'evidenceStatus',
      label: 'Evidence status',
      required: false,
      expectedType: 'enum',
      hint: 'recorded, self_reported, supported_by_evidence, estimated, or awaiting_confirmation.',
      allowedValues: [
        'recorded',
        'self_reported',
        'supported_by_evidence',
        'estimated',
        'awaiting_confirmation',
      ],
    },
  ],
  energy: [
    {
      key: 'carrier',
      label: 'Energy source / carrier',
      required: true,
      expectedType: 'enum',
      hint: 'grid_electricity, generator_electricity, diesel, petrol, lpg, or other.',
      allowedValues: [
        'grid_electricity',
        'generator_electricity',
        'diesel',
        'petrol',
        'lpg',
        'other',
      ],
    },
    {
      key: 'quantity',
      label: 'Quantity consumed',
      required: true,
      expectedType: 'number',
      hint: 'Non-negative consumption figure.',
    },
    {
      key: 'unit',
      label: 'Unit',
      required: true,
      expectedType: 'enum',
      hint: 'Must match carrier: kWh, litres, kg, or other_units.',
      allowedValues: ['kWh', 'litres', 'kg', 'other_units'],
    },
    {
      key: 'reportingPeriodOrDate',
      label: 'Reporting date or period',
      required: true,
      expectedType: 'text',
      hint: 'YYYY-MM-DD or period label (e.g. 2026-11-24).',
    },
    {
      key: 'operationalStage',
      label: 'Operational stage',
      required: true,
      expectedType: 'enum',
      hint: 'production, cold_storage, drying_heating, facility_general, or other.',
      allowedValues: [
        'production',
        'cold_storage',
        'drying_heating',
        'facility_general',
        'other',
      ],
    },
    {
      key: 'costNgn',
      label: 'Cost (NGN)',
      required: false,
      expectedType: 'number',
      hint: 'Optional invoice or fuel spend in NGN.',
    },
    {
      key: 'meterOrReference',
      label: 'Meter / bill reference',
      required: false,
      expectedType: 'text',
      hint: 'DisCo account, meter ID, or fuel voucher reference.',
    },
    {
      key: 'evidenceStatus',
      label: 'Evidence status',
      required: false,
      expectedType: 'enum',
      hint: 'recorded, self_reported, supported_by_evidence, estimated, or awaiting_confirmation.',
      allowedValues: [
        'recorded',
        'self_reported',
        'supported_by_evidence',
        'estimated',
        'awaiting_confirmation',
      ],
    },
  ],
};

export function parseCsvText(csvText: string): {
  headers: string[];
  rows: Record<string, string>[];
} {
  const lines: string[][] = [];
  let currentRow: string[] = [];
  let currentCell = '';
  let inQuotes = false;

  const cleanText = csvText.replace(/^\uFEFF/, '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');

  for (let i = 0; i < cleanText.length; i += 1) {
    const char = cleanText[i];
    const nextChar = cleanText[i + 1];

    if (char === '"') {
      if (inQuotes && nextChar === '"') {
        currentCell += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      currentRow.push(currentCell.trim());
      currentCell = '';
    } else if (char === '\n' && !inQuotes) {
      currentRow.push(currentCell.trim());
      if (currentRow.some((cell) => cell !== '')) {
        lines.push(currentRow);
      }
      currentRow = [];
      currentCell = '';
    } else {
      currentCell += char;
    }
  }

  if (currentCell.length > 0 || currentRow.length > 0) {
    currentRow.push(currentCell.trim());
    if (currentRow.some((cell) => cell !== '')) {
      lines.push(currentRow);
    }
  }

  if (lines.length === 0) {
    return { headers: [], rows: [] };
  }

  const headers = lines[0].map((h, idx) => h || `Column ${idx + 1}`);
  const rows = lines.slice(1).map((cells) => {
    const obj: Record<string, string> = {};
    headers.forEach((header, idx) => {
      obj[header] = cells[idx] ?? '';
    });
    return obj;
  });

  return { headers, rows };
}

function normalizeHeaderToken(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]/g, '');
}

const HEADER_ALIASES: Record<string, string[]> = {
  batchReference: ['batch', 'batchcode', 'batchid', 'batchref', 'batchreference', 'ref', 'reference', 'batchno'],
  productionDate: ['date', 'productiondate', 'batchdate', 'rundate'],
  productName: ['product', 'productname', 'sku', 'skuproduct', 'finishedgood'],
  materialName: ['material', 'materialname', 'rawmaterial', 'crop', 'maincrop', 'item'],
  materialInputKg: ['input', 'inputkg', 'materialinputkg', 'rawinputkg', 'rawkg'],
  saleableOutputKg: ['output', 'outputkg', 'saleableoutputkg', 'finishedkg'],
  byProductsKg: ['byproduct', 'byproducts', 'byproductskg', 'peelskg'],
  processLossKg: ['loss', 'losskg', 'processlosskg', 'wastekg'],
  category: ['category', 'materialcategory', 'type'],
  quantityOnHand: ['qty', 'quantity', 'quantityonhand', 'stock', 'onhand'],
  unit: ['unit', 'uom', 'unitofmeasurement'],
  location: ['location', 'storagelocation', 'storagearea', 'warehouse'],
  receiptDate: ['receiptdate', 'arrivaldate', 'date'],
  supplierOrReference: ['supplier', 'supplierorreference', 'waybill', 'waybillref', 'reference'],
  carrier: ['carrier', 'source', 'energysource', 'fuel'],
  quantity: ['quantity', 'amount', 'consumed', 'usage'],
  reportingPeriodOrDate: ['date', 'period', 'reportingdate', 'reportingperiodordate'],
  operationalStage: ['stage', 'operationalstage', 'area'],
  costNgn: ['cost', 'costngn', 'amountngn', 'spend'],
  meterOrReference: ['meter', 'meterref', 'meterorreference', 'billref', 'reference'],
  evidenceStatus: ['evidence', 'evidencestatus', 'status'],
  evidenceReference: ['evidenceref', 'evidencereference', 'slip', 'slipref', 'receiptref'],
};

export function suggestColumnMappings(
  headers: string[],
  datasetType: CsvDatasetType,
): Record<string, string> {
  const fields = CSV_DATASET_FIELDS[datasetType];
  const mapping: Record<string, string> = {};
  const usedHeaders = new Set<string>();

  for (const field of fields) {
    const aliases = new Set([
      normalizeHeaderToken(field.key),
      normalizeHeaderToken(field.label),
      ...(HEADER_ALIASES[field.key] ?? []),
    ]);

    const exact = headers.find(
      (h) => !usedHeaders.has(h) && aliases.has(normalizeHeaderToken(h)),
    );
    if (exact) {
      mapping[field.key] = exact;
      usedHeaders.add(exact);
    } else {
      mapping[field.key] = '';
    }
  }

  return mapping;
}

const VALID_ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

const CARRIER_ALLOWED_UNITS: Record<string, string[]> = {
  grid_electricity: ['kWh'],
  generator_electricity: ['kWh'],
  diesel: ['litres'],
  petrol: ['litres'],
  lpg: ['kg', 'litres'],
  other: ['kg', 'litres', 'kWh', 'other_units'],
};

export function validateCsvRows(options: {
  datasetType: CsvDatasetType;
  fileName: string;
  headers: string[];
  rawRows: Record<string, string>[];
  columnMappings: Record<string, string>;
  existingKeys?: Set<string>;
}): CsvImportPreviewResult {
  const fields = CSV_DATASET_FIELDS[options.datasetType];
  const seenKeysInFile = new Set<string>();
  const existingKeys = options.existingKeys ?? new Set<string>();

  const rows: CsvValidatedRow[] = options.rawRows.map((raw, index) => {
    const mapped: Record<string, string> = {};
    for (const field of fields) {
      const sourceHeader = options.columnMappings[field.key];
      mapped[field.key] = sourceHeader ? (raw[sourceHeader] ?? '').trim() : '';
    }

    const errors: string[] = [];
    const warnings: string[] = [];

    for (const field of fields) {
      const value = mapped[field.key];
      if (field.required && !value) {
        errors.push(`Add ${field.label.toLowerCase()} to import this row.`);
        continue;
      }
      if (!value) {
        if (options.datasetType === 'production' && field.key === 'saleableOutputKg') {
          warnings.push('Saleable output is blank; this row will import as a draft batch.');
        }
        continue;
      }

      if (field.expectedType === 'number') {
        const parsed = Number(value.replace(/,/g, ''));
        if (!Number.isFinite(parsed) || parsed < 0) {
          errors.push(`Enter a valid non-negative number for ${field.label.toLowerCase()}.`);
        } else if (field.key === 'materialInputKg' && parsed <= 0) {
          errors.push('Material input quantity must be greater than zero.');
        }
      } else if (field.expectedType === 'date') {
        if (!VALID_ISO_DATE.test(value)) {
          errors.push(`Use YYYY-MM-DD format for ${field.label.toLowerCase()} (found "${value}").`);
        }
      } else if (field.expectedType === 'enum' && field.allowedValues) {
        if (!field.allowedValues.includes(value)) {
          errors.push(
            `Value "${value}" is not recognised for ${field.label.toLowerCase()}.`,
          );
        }
      }
    }

    if (options.datasetType === 'energy' && mapped.carrier && mapped.unit) {
      const allowed = CARRIER_ALLOWED_UNITS[mapped.carrier];
      if (allowed && !allowed.includes(mapped.unit)) {
        errors.push(
          `Unit "${mapped.unit}" does not match ${mapped.carrier.replace('_', ' ')} (expected ${allowed.join(' or ')}).`,
        );
      }
    }

    if (mapped.evidenceStatus === 'supported_by_evidence') {
      const ref = mapped.evidenceReference || mapped.supplierOrReference || mapped.meterOrReference;
      if (!ref) {
        warnings.push(
          'Marked as Supported by evidence without a slip or receipt reference.',
        );
      }
    } else if (!mapped.evidenceStatus) {
      warnings.push('Evidence status omitted; row will default to Self-reported.');
    }

    // Duplicate detection key per dataset
    let dedupeKey = '';
    if (options.datasetType === 'production' && mapped.batchReference) {
      dedupeKey = mapped.batchReference.toLowerCase();
    } else if (
      options.datasetType === 'inventory' &&
      mapped.materialName &&
      mapped.location
    ) {
      dedupeKey = `${mapped.materialName.toLowerCase()}::${mapped.location}`;
    } else if (
      options.datasetType === 'energy' &&
      mapped.carrier &&
      mapped.reportingPeriodOrDate &&
      mapped.operationalStage
    ) {
      dedupeKey = `${mapped.carrier}::${mapped.reportingPeriodOrDate}::${mapped.operationalStage}`;
    }

    let isDuplicate = false;
    if (dedupeKey) {
      if (existingKeys.has(dedupeKey) || seenKeysInFile.has(dedupeKey)) {
        isDuplicate = true;
        warnings.push(
          'Possible duplicate entry matching an existing record or earlier row in this CSV.',
        );
      }
      seenKeysInFile.add(dedupeKey);
    }

    return {
      rowNumber: index + 2,
      raw,
      mapped,
      errors,
      warnings,
      isDuplicate,
      included: errors.length === 0,
    };
  });

  const validCount = rows.filter((r) => r.errors.length === 0).length;
  const errorCount = rows.filter((r) => r.errors.length > 0).length;
  const warningCount = rows.filter((r) => r.warnings.length > 0).length;
  const duplicateCount = rows.filter((r) => r.isDuplicate).length;

  return {
    datasetType: options.datasetType,
    fileName: options.fileName,
    headers: options.headers,
    rawRowCount: options.rawRows.length,
    columnMappings: options.columnMappings,
    rows,
    validCount,
    errorCount,
    warningCount,
    duplicateCount,
  };
}

export function buildSampleCsvTemplate(datasetType: CsvDatasetType): string {
  if (datasetType === 'production') {
    return [
      'batchReference,productionDate,productName,materialName,materialInputKg,saleableOutputKg,byProductsKg,processLossKg,evidenceStatus,evidenceReference',
      'B-2026-120,2026-11-26,High-Quality Cassava Flour (HQCF),Fresh Cassava Tubers (TMS 419),2400,1760,490,85,supported_by_evidence,WB-2026-884',
      'B-2026-121,2026-11-27,Roasted White Garri (50kg),Fresh Cassava Tubers (TMS 419),1850,1320,380,60,self_reported,SHIFT-LOG-42',
    ].join('\n');
  }

  if (datasetType === 'inventory') {
    return [
      'materialName,category,quantityOnHand,unit,location,receiptDate,supplierOrReference,evidenceStatus',
      'Fresh Cassava Tubers (TMS 419),raw_produce,3200,kg,yard,2026-11-26,Alhaji Musa Farms · WB-902,supported_by_evidence',
      'Fresh Plantain Bunches,raw_produce,950,kg,cold_room,2026-11-25,Odeda Growers Co-op · CR-118,recorded',
    ].join('\n');
  }

  return [
    'carrier,quantity,unit,reportingPeriodOrDate,operationalStage,costNgn,meterOrReference,evidenceStatus',
    'grid_electricity,410,kWh,2026-11-26,production,92250,IBEDC-MTR-4401,supported_by_evidence',
    'diesel,180,litres,2026-11-26,cold_storage,261000,GEN-LOG-22,recorded',
  ].join('\n');
}
