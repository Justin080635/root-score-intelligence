export type TerminologyDomain =
  | 'metric'
  | 'evidence'
  | 'readiness'
  | 'material_flow'
  | 'investment'
  | 'operational_input';

export interface TerminologyEntry {
  /** Frontend canonical identifier used in UI state and fixtures */
  canonicalId: string;
  /** Formal technical name retained for Level 3 disclosures and reports */
  canonicalLabel: string;
  /** Exact backend field/column identifier when confirmed, otherwise explicitly pending */
  backendIdentifier: string;
  domain: TerminologyDomain;
  /** Level 1: Clear business label shown directly in the interface */
  userLabel: string;
  /** Level 2: Brief plain-language sentence explaining what it means */
  shortExplanation: string;
  /** Guidance for operators entering or reviewing supporting data (prepares Task 4 forms) */
  inputGuidance: {
    fieldQuestion: string;
    whatIsRequired: string;
    example: string;
    whyNeeded: string;
    isRequiredByDefault: boolean;
  };
  /** Standardized measurement unit */
  unit: string;
  /** Level 2/3 result interpretation guidance */
  resultExplanation: {
    howToReadResult: string;
    whenMissing: string;
    estimateVsRecordedNote: string;
  };
  /** Level 3: Optional formal definition, calculation basis, and assumptions */
  technicalDetail: {
    formalDefinition: string;
    calculationBasis: string;
    assumptionsNote: string;
  };
  /** Consistent user-friendly validation message */
  validationMessage: string;
}

export const TERMINOLOGY_DICTIONARY = {
  // --- C. Four Principal Resource Metrics ---
  avoidable_loss_rate: {
    canonicalId: 'avoidable_loss_rate',
    canonicalLabel: 'Avoidable Material Loss Rate',
    backendIdentifier: 'Awaiting technical confirmation',
    domain: 'metric',
    userLabel: 'Materials lost during production',
    shortExplanation:
      'Share of your main raw materials lost as avoidable waste or spoiled batches instead of becoming usable product.',
    inputGuidance: {
      fieldQuestion: 'How much raw material was wasted or spoiled during processing?',
      whatIsRequired:
        'Total weight of spilled, over-trimmed, or spoiled work-in-progress materials during a production run.',
      example: 'Example: 145 kg of cassava spoiled during drying on Batch #12.',
      whyNeeded:
        'Separates preventable processing losses from normal crop peels or husks so you only count savings you can actually recover.',
      isRequiredByDefault: true,
    },
    unit: '% of defined material input',
    resultExplanation: {
      howToReadResult:
        'A lower percentage means less raw material is being lost on the processing floor.',
      whenMissing:
        'Shown as "--" until batch input weights and processing loss logs are recorded for this period.',
      estimateVsRecordedNote:
        'Check the evidence tag: self-reported estimates may shift once weighbridge or line-scale records are attached.',
    },
    technicalDetail: {
      formalDefinition:
        'Avoidable Material Loss Rate measures avoidable process waste plus production spoilage relative to defined material input.',
      calculationBasis:
        '(Avoidable process waste + Production spoilage) / Defined material input × 100',
      assumptionsNote:
        'Computed by backend analytical engine; excludes unavoidable by-products such as peels and chaff.',
    },
    validationMessage:
      'Please enter a non-negative loss weight in kg that does not exceed total batch material input.',
  },

  production_yield: {
    canonicalId: 'production_yield',
    canonicalLabel: 'Production Yield',
    backendIdentifier: 'Awaiting technical confirmation',
    domain: 'metric',
    userLabel: 'How much of your input became sellable product',
    shortExplanation:
      'Share of your main raw materials converted into finished goods ready to pack and sell.',
    inputGuidance: {
      fieldQuestion: 'How much finished, sellable product came out of the batch?',
      whatIsRequired:
        'Net weight of finished goods that passed quality checks and are ready for sale.',
      example: 'Example: 1,850 kg of packaged cassava flour from 2,500 kg of raw tubers.',
      whyNeeded:
        'Shows how efficiently your line converts purchased raw materials into revenue-generating output.',
      isRequiredByDefault: true,
    },
    unit: '% saleable output',
    resultExplanation: {
      howToReadResult:
        'A higher percentage means more of every tonne you buy ends up as finished goods you can sell.',
      whenMissing:
        'Shown as "--" until both raw material intake and finished output weights are recorded.',
      estimateVsRecordedNote:
        'Documented figures backed by weighbridge and packing slips carry higher confidence than manual estimates.',
    },
    technicalDetail: {
      formalDefinition:
        'Production Yield expresses saleable finished output as a percentage of defined raw material input.',
      calculationBasis:
        'Saleable finished output / Defined material input × 100',
      assumptionsNote:
        'Moisture changes and added process water are tracked separately in the full Material Balance.',
    },
    validationMessage:
      'Please enter a finished product weight in kg greater than zero when recording a completed batch.',
  },

  inventory_spoilage_rate: {
    canonicalId: 'inventory_spoilage_rate',
    canonicalLabel: 'Inventory Spoilage Rate',
    backendIdentifier: 'Awaiting technical confirmation',
    domain: 'metric',
    userLabel: 'Stock lost to spoilage',
    shortExplanation:
      'Share of stored raw materials or finished stock that spoiled before it could be processed or sold.',
    inputGuidance: {
      fieldQuestion: 'How much stored stock spoiled or had to be thrown away?',
      whatIsRequired:
        'Weight of raw commodities or finished goods written off due to heat, moisture, pests, or holding delays.',
      example: 'Example: 420 kg of raw cassava tubers spoiled after 4 days in ambient storage.',
      whyNeeded:
        'Quantifies storage losses that upgrades like cold rooms or better scheduling could prevent.',
      isRequiredByDefault: true,
    },
    unit: '% of available stock',
    resultExplanation: {
      howToReadResult:
        'A lower rate means fewer bags or tubers are going bad in storage before reaching production or customers.',
      whenMissing:
        'Shown as "--" until warehouse stock counts and spoilage write-offs are recorded.',
      estimateVsRecordedNote:
        'Supervisor counts without disposal slips are flagged as Self-reported rather than Documented.',
    },
    technicalDetail: {
      formalDefinition:
        'Inventory Spoilage Rate measures spoiled stored raw and finished stock as a share of total available inventory.',
      calculationBasis:
        'Inventory spoilage mass / Total available stock mass × 100',
      assumptionsNote:
        'Covers pre-processing raw stock and stored finished goods; does not include mid-line production spoilage.',
    },
    validationMessage:
      'Please enter spoiled stock weight in kg (0 or higher) and note the main spoilage cause.',
  },

  energy_intensity: {
    canonicalId: 'energy_intensity',
    canonicalLabel: 'Energy Intensity',
    backendIdentifier: 'Awaiting technical confirmation',
    domain: 'metric',
    userLabel: 'Energy used to produce your products',
    shortExplanation:
      'Combined grid electricity, generator diesel, and heating fuel used for each tonne of finished product.',
    inputGuidance: {
      fieldQuestion: 'How much electricity, diesel, or dryer fuel was used?',
      whatIsRequired:
        'Grid kWh readings, diesel litres consumed, or thermal fuel quantities for the reporting period.',
      example: 'Example: 1,450 kWh grid power + 620 litres diesel for 10 tonnes of output.',
      whyNeeded:
        'Connects power and generator fuel bills directly to output volume so energy-saving upgrades can be sized accurately.',
      isRequiredByDefault: true,
    },
    unit: 'kWh / tonne output',
    resultExplanation: {
      howToReadResult:
        'A lower number means you spend less energy—and usually less cash—to produce each tonne of finished food.',
      whenMissing:
        'Shown as "--" until utility bills or generator fuel logs are linked alongside finished output records.',
      estimateVsRecordedNote:
        'When daily generator run-hours are missing, fuel receipts produce an Estimated figure until direct logs are added.',
    },
    technicalDetail: {
      formalDefinition:
        'Energy Intensity aggregates grid electricity, diesel-equivalent kWh, and thermal energy per metric tonne of saleable output.',
      calculationBasis:
        'Total energy consumed (kWh equivalent) / Saleable finished output (tonnes)',
      assumptionsNote:
        'Diesel and thermal fuel conversions rely on standard backend calorific factors.',
    },
    validationMessage:
      'Please enter valid non-negative meter readings or fuel quantities in litres or kWh.',
  },

  // --- B. Data Readiness & Evidence Classifications ---
  data_coverage: {
    canonicalId: 'data_coverage',
    canonicalLabel: 'Data Coverage',
    backendIdentifier: 'Awaiting technical confirmation',
    domain: 'readiness',
    userLabel: 'How much of your operations have records',
    shortExplanation:
      'Share of your production, storage, energy, and facility streams with usable information for this period.',
    inputGuidance: {
      fieldQuestion: 'Which areas of the business have records for this period?',
      whatIsRequired:
        'At least one active stream across production batches, inventory counts, energy bills, or facility profile.',
      example: 'Example: 3 of 4 streams active (72% coverage) when energy logs are partial.',
      whyNeeded:
        'Shows how complete the picture is before relying on the numbers for big spending or loan decisions.',
      isRequiredByDefault: false,
    },
    unit: '% of streams covered',
    resultExplanation: {
      howToReadResult:
        'Higher coverage means results reflect actual operations across more of your facility.',
      whenMissing:
        '0% coverage means no operational records have been connected for the selected reporting period yet.',
      estimateVsRecordedNote:
        'High coverage can still include estimated periods—check the evidence breakdown alongside coverage.',
    },
    technicalDetail: {
      formalDefinition:
        'Data Coverage reflects the weighted completeness of operational data streams ingested for the selected period.',
      calculationBasis:
        'Active stream coverage aggregated by backend readiness service.',
      assumptionsNote:
        'Streams with partial intervals remain flagged until all weeks in the reporting window are closed.',
    },
    validationMessage:
      'Connect at least one operational stream to establish baseline readiness.',
  },

  period_completeness: {
    canonicalId: 'period_completeness',
    canonicalLabel: 'Reporting Period Completeness',
    backendIdentifier: 'Awaiting technical confirmation',
    domain: 'readiness',
    userLabel: 'Are records complete for this period?',
    shortExplanation:
      'Whether all weeks and shifts in the selected reporting window have been logged.',
    inputGuidance: {
      fieldQuestion: 'Do your records cover the full selected date range?',
      whatIsRequired:
        'Start and end coverage across every operating week in the chosen period.',
      example: 'Example: October complete; final week of November still awaiting logs.',
      whyNeeded:
        'Prevents partial weeks from looking like a full quarter when reviewing yields or costs.',
      isRequiredByDefault: false,
    },
    unit: 'Time window status',
    resultExplanation: {
      howToReadResult:
        'Complete periods give reliable period-to-period comparisons; partial periods should be read as in-progress.',
      whenMissing:
        'Indicates the period has not started or no records have been uploaded for those dates yet.',
      estimateVsRecordedNote:
        'Partial periods often rely on temporary estimates for missing weeks.',
    },
    technicalDetail: {
      formalDefinition:
        'Reporting Period Completeness tracks calendar coverage across the active reporting window.',
      calculationBasis: 'Verified date-range intervals vs total scheduled operating days.',
      assumptionsNote: 'Updated by backend ingestion validation.',
    },
    validationMessage:
      'Ensure uploaded logs match the dates of the selected reporting period.',
  },

  evidence_documented: {
    canonicalId: 'documented',
    canonicalLabel: 'Documented',
    backendIdentifier: 'Awaiting technical confirmation',
    domain: 'evidence',
    userLabel: 'Documented (backed by receipts or slips)',
    shortExplanation:
      'Backed by source documents like weighbridge tickets, supplier invoices, or utility bills—not automatically checked by an outside auditor.',
    inputGuidance: {
      fieldQuestion: 'Do you have a receipt, weighbridge slip, or bill for this entry?',
      whatIsRequired:
        'Reference to a physical or digital source document supporting the recorded figure.',
      example: 'Example: DisCo electricity invoice or weighbridge receiving slip.',
      whyNeeded:
        'Helps lenders and managers distinguish receipt-backed records from manual estimates while noting external audits have not run.',
      isRequiredByDefault: false,
    },
    unit: 'Evidence tag',
    resultExplanation: {
      howToReadResult:
        'Strongest internal evidence tier available, though still subject to human entry accuracy unless independently audited.',
      whenMissing: 'Count is 0 when no receipt-backed streams are attached.',
      estimateVsRecordedNote:
        'Documented does not mean independently verified by a third party.',
    },
    technicalDetail: {
      formalDefinition:
        'Canonical evidence classification "documented": entries linked to supporting source artefacts.',
      calculationBasis: 'Assigned per ingested record or stream by backend validation.',
      assumptionsNote:
        'Does not imply third-party audit or external assurance unless separately certified.',
    },
    validationMessage:
      'Attach or reference a valid source document when marking an entry as Documented.',
  },

  evidence_self_reported: {
    canonicalId: 'self_reported',
    canonicalLabel: 'Self-reported',
    backendIdentifier: 'Awaiting technical confirmation',
    domain: 'evidence',
    userLabel: 'Self-reported (team logbooks)',
    shortExplanation:
      'Entered directly by your supervisors or operators from daily counts, without attached outside receipts.',
    inputGuidance: {
      fieldQuestion: 'Was this figure recorded directly from internal logbooks?',
      whatIsRequired: 'Direct operator entry from internal tally sheets or stock counts.',
      example: 'Example: Weekly supervisor warehouse spoilage tally.',
      whyNeeded:
        'Preserves useful day-to-day operational tracking even when formal vendor receipts do not exist.',
      isRequiredByDefault: false,
    },
    unit: 'Evidence tag',
    resultExplanation: {
      howToReadResult:
        'Useful for operational visibility; attaching weigh-slips or photos later strengthens confidence.',
      whenMissing: 'Count is 0 when no operator-entered streams are active.',
      estimateVsRecordedNote:
        'Reflects direct internal observation rather than automated meter or third-party proof.',
    },
    technicalDetail: {
      formalDefinition:
        'Canonical evidence classification "self_reported": operator-submitted measurements without external source attachments.',
      calculationBasis: 'Assigned when record lacks external supporting document.',
      assumptionsNote: 'Internal operator discipline determines precision.',
    },
    validationMessage:
      'Record the date and person responsible for self-reported counts.',
  },

  evidence_estimated: {
    canonicalId: 'estimated',
    canonicalLabel: 'Estimated',
    backendIdentifier: 'Awaiting technical confirmation',
    domain: 'evidence',
    userLabel: 'Estimated (rough or partial data)',
    shortExplanation:
      'Filled in using rough figures or averages because direct daily measurements were missing.',
    inputGuidance: {
      fieldQuestion: 'Is this figure an estimate for missing measurements?',
      whatIsRequired:
        'Explicit acknowledgement when figures are prorated or approximated from partial records.',
      example: 'Example: Estimating 11 days of generator runtime from bulk diesel spend.',
      whyNeeded:
        'Prevents temporary guesses from being mistaken for verified measurements during financial decisions.',
      isRequiredByDefault: false,
    },
    unit: 'Evidence tag',
    resultExplanation: {
      howToReadResult:
        'Treat Estimated numbers as directional guides only; replace them with direct logs before committing capital.',
      whenMissing: 'Count is 0 when no estimated streams exist.',
      estimateVsRecordedNote:
        'Estimated figures carry higher uncertainty than Documented or Self-reported values.',
    },
    technicalDetail: {
      formalDefinition:
        'Canonical evidence classification "estimated": values inferred across incomplete measurement intervals.',
      calculationBasis: 'Assigned automatically when backend fills or flags partial series.',
      assumptionsNote: 'Must never be presented as guaranteed or verified fact.',
    },
    validationMessage:
      'Flag any approximated interval clearly so estimates stay separated from measured logs.',
  },

  // --- D. Material Flow & Balance (8 Canonical Categories) ---
  material_balance: {
    canonicalId: 'material_balance',
    canonicalLabel: 'Material Balance & Resource Flow',
    backendIdentifier: 'Awaiting technical confirmation',
    domain: 'material_flow',
    userLabel: 'Where your materials went',
    shortExplanation:
      'Shows how all raw materials and added water/ingredients split into sellable goods, normal by-products, losses, and unaccounted gaps.',
    inputGuidance: {
      fieldQuestion: 'How did your incoming materials break down across output and losses?',
      whatIsRequired:
        'Intake weights, added ingredients/water, finished product, by-products, and recorded waste/spoilage.',
      example: 'Example: 42,500 kg raw intake + 6,800 kg water/additives balanced against outputs.',
      whyNeeded:
        'Stops normal crop peels or missing scale weights from being wrongly counted as preventable factory waste.',
      isRequiredByDefault: true,
    },
    unit: 'kg and % share',
    resultExplanation: {
      howToReadResult:
        'Follow materials left-to-right: green paths show value kept; red paths show preventable loss; yellow shows gaps needing scale checks.',
      whenMissing:
        'Shows the 8-part layout with "-- kg" until batch and storage records are logged.',
      estimateVsRecordedNote:
        'Unbalanced weights remain in "Materials we cannot yet account for" until weighed.',
    },
    technicalDetail: {
      formalDefinition:
        '8-category mass-balance accounting separating recoverable value, avoidable losses, and unexplained variance.',
      calculationBasis:
        'Input mass (Defined input + Added inputs) reconciled against 6 destination categories.',
      assumptionsNote:
        'Not all non-saleable mass is waste; unavoidable by-products and unexplained differences are kept distinct.',
    },
    validationMessage:
      'Review missing hopper or moisture weights if unaccounted differences exceed normal moisture evaporation.',
  },

  defined_input: {
    canonicalId: 'defined_input',
    canonicalLabel: 'Defined material input',
    backendIdentifier: 'Awaiting technical confirmation',
    domain: 'material_flow',
    userLabel: 'Main raw materials brought in',
    shortExplanation: 'Raw agricultural crops or grains weighed on arrival for processing.',
    inputGuidance: {
      fieldQuestion: 'How many kilograms of main raw crop did you bring in?',
      whatIsRequired: 'Receiving weight of primary agricultural commodities.',
      example: 'Example: 42,500 kg of raw cassava tubers and maize.',
      whyNeeded: 'Serves as the starting baseline for calculating yield and loss percentages.',
      isRequiredByDefault: true,
    },
    unit: 'kg (% of total input)',
    resultExplanation: {
      howToReadResult: 'Your main raw material volume entering the plant.',
      whenMissing: 'Shown as "-- kg" until receiving weights are logged.',
      estimateVsRecordedNote: 'Weighbridge or receiving slips provide strongest accuracy.',
    },
    technicalDetail: {
      formalDefinition: 'Canonical flow category "defined_input": primary raw commodity mass.',
      calculationBasis: 'Sum of received primary raw material batch weights.',
      assumptionsNote: 'Excludes process water and secondary conditioning ingredients.',
    },
    validationMessage: 'Enter a positive weight in kg for raw materials received.',
  },

  added_inputs: {
    canonicalId: 'added_inputs',
    canonicalLabel: 'Added ingredients & water',
    backendIdentifier: 'Awaiting technical confirmation',
    domain: 'material_flow',
    userLabel: 'Water and extra ingredients added',
    shortExplanation:
      'Process wash water, conditioning liquid, or secondary ingredients mixed in during production.',
    inputGuidance: {
      fieldQuestion: 'How much water or extra ingredients were added during processing?',
      whatIsRequired: 'Estimated or metered weight of added water and secondary ingredients.',
      example: 'Example: 6,800 kg of process water and fortificants.',
      whyNeeded: 'Accounts for extra weight entering the line so total mass balances fairly.',
      isRequiredByDefault: false,
    },
    unit: 'kg (% of total input)',
    resultExplanation: {
      howToReadResult: 'Included in total processing mass without inflating raw crop yield.',
      whenMissing: 'Shown as "-- kg" until secondary ingredient logs are provided.',
      estimateVsRecordedNote: 'Often estimated from batch mixing recipes unless metered.',
    },
    technicalDetail: {
      formalDefinition:
        'Canonical flow category "added_inputs": non-primary mass added in-process.',
      calculationBasis: 'Measured or recipe-based weight of water and secondary ingredients.',
      assumptionsNote: 'Tracked separately from Defined material input.',
    },
    validationMessage: 'Enter 0 or a positive kg weight for added water or ingredients.',
  },

  saleable_output: {
    canonicalId: 'saleable_output',
    canonicalLabel: 'Saleable finished output',
    backendIdentifier: 'Awaiting technical confirmation',
    domain: 'material_flow',
    userLabel: 'Finished goods ready to sell',
    shortExplanation: 'Primary finished food product that passed quality checks for sale.',
    inputGuidance: {
      fieldQuestion: 'How many kilograms of sellable finished product were packed?',
      whatIsRequired: 'Net weight of quality-approved finished goods.',
      example: 'Example: 31,535 kg of packaged flour and grits.',
      whyNeeded: 'Determines Production Yield and energy used per tonne of finished output.',
      isRequiredByDefault: true,
    },
    unit: 'kg (% of total mass)',
    resultExplanation: {
      howToReadResult: 'Core revenue-generating output from your processing runs.',
      whenMissing: 'Shown as "-- kg" until finished batch weights are recorded.',
      estimateVsRecordedNote: 'Packing tallies or dispatch weights provide highest reliability.',
    },
    technicalDetail: {
      formalDefinition: 'Canonical flow category "saleable_output": primary sellable goods.',
      calculationBasis: 'Net weight of finished packaged goods meeting grade.',
      assumptionsNote: 'Excludes animal-feed by-products and rejected batches.',
    },
    validationMessage: 'Enter finished saleable output weight in kg.',
  },

  unavoidable_byproducts: {
    canonicalId: 'unavoidable_byproducts',
    canonicalLabel: 'Unavoidable by-products',
    backendIdentifier: 'Awaiting technical confirmation',
    domain: 'material_flow',
    userLabel: 'Normal by-products (peels, bran, husks)',
    shortExplanation:
      'Natural crop parts separated during processing—not counted as avoidable waste.',
    inputGuidance: {
      fieldQuestion: 'How much normal peel, husk, or bran was separated?',
      whatIsRequired: 'Weight of inherent crop fractions such as cassava peels or maize bran.',
      example: 'Example: 9,180 kg of peels and fibrous chaff sold as animal feed.',
      whyNeeded:
        'Prevents natural crop fractions from exaggerating your avoidable waste numbers.',
      isRequiredByDefault: false,
    },
    unit: 'kg (% of total mass)',
    resultExplanation: {
      howToReadResult:
        'Non-saleable main product mass that is structurally normal—and often sold as feed.',
      whenMissing: 'Shown as "-- kg" until by-product weights are logged.',
      estimateVsRecordedNote: 'Distinguished explicitly from avoidable waste.',
    },
    technicalDetail: {
      formalDefinition:
        'Canonical flow category "unavoidable_byproducts": inherent anatomical crop fractions.',
      calculationBasis: 'Weighed peels, bran, husks, or standard crop extraction fractions.',
      assumptionsNote: 'Never classified as avoidable waste in investment savings.',
    },
    validationMessage: 'Enter a non-negative kg weight for unavoidable by-products.',
  },

  avoidable_waste: {
    canonicalId: 'avoidable_waste',
    canonicalLabel: 'Avoidable process waste',
    backendIdentifier: 'Awaiting technical confirmation',
    domain: 'material_flow',
    userLabel: 'Avoidable waste during processing',
    shortExplanation:
      'Spillage, over-trimming, or line rejects that better handling or equipment could prevent.',
    inputGuidance: {
      fieldQuestion: 'How much material was spilled or wasted on the line?',
      whatIsRequired: 'Weight of floor spillage, excess trimming, and machine rejects.',
      example: 'Example: 2,720 kg lost to hopper spillage and excessive peeling.',
      whyNeeded: 'Identifies recoverable cost savings on the processing floor.',
      isRequiredByDefault: true,
    },
    unit: 'kg (% of total mass)',
    resultExplanation: {
      howToReadResult: 'Direct target for operator training and equipment tuning.',
      whenMissing: 'Shown as "-- kg" until process waste logs are submitted.',
      estimateVsRecordedNote: 'Separates preventable spillage from normal peels.',
    },
    technicalDetail: {
      formalDefinition:
        'Canonical flow category "avoidable_waste": recoverable in-process material loss.',
      calculationBasis: 'Sum of documented or reported spillage and excess trimming losses.',
      assumptionsNote: 'Eligible for operational improvement and project savings analysis.',
    },
    validationMessage: 'Enter a valid non-negative weight in kg for avoidable waste.',
  },

  production_spoilage: {
    canonicalId: 'production_spoilage',
    canonicalLabel: 'Production spoilage',
    backendIdentifier: 'Awaiting technical confirmation',
    domain: 'material_flow',
    userLabel: 'Goods spoiled during processing',
    shortExplanation:
      'Batches ruined mid-line by scorching, over-drying, power cuts, or contamination.',
    inputGuidance: {
      fieldQuestion: 'How much product spoiled while being dried, milled, or cooled?',
      whatIsRequired: 'Weight of work-in-progress batches discarded during processing.',
      example: 'Example: 1,140 kg of scorched cassava mash during a dryer outage.',
      whyNeeded: 'Highlights equipment reliability and temperature-control gaps.',
      isRequiredByDefault: true,
    },
    unit: 'kg (% of total mass)',
    resultExplanation: {
      howToReadResult: 'Shows losses happening inside active production steps.',
      whenMissing: 'Shown as "-- kg" until batch spoilage logs are recorded.',
      estimateVsRecordedNote: 'Tracked separately from warehouse storage spoilage.',
    },
    technicalDetail: {
      formalDefinition:
        'Canonical flow category "production_spoilage": work-in-progress quality failures.',
      calculationBasis: 'Mass of rejected semi-processed batches discarded mid-line.',
      assumptionsNote: 'Tracked independently of Inventory spoilage.',
    },
    validationMessage: 'Enter 0 or a positive kg weight for mid-line production spoilage.',
  },

  inventory_spoilage: {
    canonicalId: 'inventory_spoilage',
    canonicalLabel: 'Inventory spoilage',
    backendIdentifier: 'Awaiting technical confirmation',
    domain: 'material_flow',
    userLabel: 'Stock spoiled in storage',
    shortExplanation:
      'Raw commodities or finished goods that spoiled in storage before use or sale.',
    inputGuidance: {
      fieldQuestion: 'How much stock spoiled while sitting in storage?',
      whatIsRequired: 'Weight of raw or finished stock discarded prior to production or sale.',
      example: 'Example: 2,040 kg of raw tubers spoiled after sitting >72h without cooling.',
      whyNeeded: 'Core baseline for cold storage and warehouse improvement appraisals.',
      isRequiredByDefault: true,
    },
    unit: 'kg (% of total mass)',
    resultExplanation: {
      howToReadResult:
        'Shows how much money is being lost while stock waits in warm or damp storage.',
      whenMissing: 'Shown as "-- kg" until warehouse write-offs are logged.',
      estimateVsRecordedNote: 'Directly informs eligible savings in Cold Storage models.',
    },
    technicalDetail: {
      formalDefinition:
        'Canonical flow category "inventory_spoilage": pre-processing or post-production storage losses.',
      calculationBasis: 'Mass of stored stock written off due to spoilage.',
      assumptionsNote: 'Kept distinct from mid-line production spoilage.',
    },
    validationMessage: 'Enter spoiled storage weight in kg (0 or higher).',
  },

  unexplained_difference: {
    canonicalId: 'unexplained_difference',
    canonicalLabel: 'Unexplained material differences',
    backendIdentifier: 'Awaiting technical confirmation',
    domain: 'material_flow',
    userLabel: 'Materials we cannot yet account for',
    shortExplanation:
      'Weight gap between incoming and outgoing records (such as moisture loss or unweighed transfers)—not confirmed waste.',
    inputGuidance: {
      fieldQuestion: 'Are all transfers and drying moisture changes weighed?',
      whatIsRequired:
        'No separate entry needed; automatically shows any remaining mass gap across weighed streams.',
      example: 'Example: 2,685 kg gap largely caused by unmeasured drying moisture loss.',
      whyNeeded:
        'Stops unweighed moisture evaporation or missing scale tickets from being wrongly treated as stolen or wasted stock.',
      isRequiredByDefault: false,
    },
    unit: 'kg (% of total mass)',
    resultExplanation: {
      howToReadResult:
        'A large gap is a signal to check scales, moisture logs, or unrecorded transfers—not proof of waste.',
      whenMissing: 'Shown as "-- kg" until material balance logs exist.',
      estimateVsRecordedNote: 'Never counted as recoverable savings in investment appraisals.',
    },
    technicalDetail: {
      formalDefinition:
        'Canonical flow category "unexplained_difference": unreconciled mass-balance residual.',
      calculationBasis:
        'Total Input Mass minus sum of measured outputs, by-products, and recorded losses.',
      assumptionsNote:
        'Must not be conflated with confirmed avoidable waste or automatically attributed to theft.',
    },
    validationMessage:
      'Add post-drying moisture readings or intermediate scale weights to narrow unexplained gaps.',
  },

  // --- F. Investment Intelligence ---
  project_cost: {
    canonicalId: 'project_cost',
    canonicalLabel: 'Estimated Project Cost',
    backendIdentifier: 'Awaiting technical confirmation',
    domain: 'investment',
    userLabel: 'Upfront cost to buy and install',
    shortExplanation:
      'Estimated total capital needed for equipment, installation, and commissioning.',
    inputGuidance: {
      fieldQuestion: 'What is the quoted upfront cost of the equipment or upgrade?',
      whatIsRequired: 'Vendor quote or capital budget in NGN including installation.',
      example: 'Example: NGN 18,500,000 for a 15 MT solar-assisted cold storage room.',
      whyNeeded: 'Establishes how much capital needs to be funded by cash or a loan.',
      isRequiredByDefault: true,
    },
    unit: 'NGN',
    resultExplanation: {
      howToReadResult: 'Compare against yearly net savings to see how quickly the asset pays back.',
      whenMissing: 'Shown as "-- NGN" until an improvement option is evaluated.',
      estimateVsRecordedNote: 'Uses supplier quotes or engineering estimates until contracted.',
    },
    technicalDetail: {
      formalDefinition: 'Total estimated Capital Expenditure (CapEx) for the proposed upgrade.',
      calculationBasis: 'Equipment + civil works + installation + commissioning costs.',
      assumptionsNote: 'Excludes ongoing annual maintenance (deducted in Net Projected Savings).',
    },
    validationMessage: 'Enter a valid positive project cost in NGN.',
  },

  projected_savings: {
    canonicalId: 'projected_savings',
    canonicalLabel: 'Projected & Net Projected Savings',
    backendIdentifier: 'Awaiting technical confirmation',
    domain: 'investment',
    userLabel: 'Expected yearly savings (before & after running costs)',
    shortExplanation:
      'Estimated annual value of reduced spoilage or fuel costs, shown before and after the new equipment’s operating expenses. Projections are not guaranteed.',
    inputGuidance: {
      fieldQuestion: 'Which confirmed losses would this upgrade help reduce?',
      whatIsRequired: 'Target loss categories and expected operating & maintenance cost.',
      example: 'Example: NGN 7,420,000 gross yearly savings; NGN 6,180,000 net after maintenance.',
      whyNeeded: 'Shows realistic cash savings after paying to run and maintain the new asset.',
      isRequiredByDefault: true,
    },
    unit: 'NGN / year',
    resultExplanation: {
      howToReadResult:
        'Focus on Net Savings (after operating costs) when judging whether the upgrade pays for itself.',
      whenMissing: 'Shown as "-- NGN / yr" until baseline losses and project parameters are linked.',
      estimateVsRecordedNote:
        'Projections depend on throughput and price assumptions and are never guaranteed savings.',
    },
    technicalDetail: {
      formalDefinition:
        'Gross Projected Savings minus incremental annual O&M equals Net Projected Savings.',
      calculationBasis: 'Eligible baseline loss value × expected reduction % - annual O&M.',
      assumptionsNote:
        'Assumption-based projection; sensitivity scenarios show conservative downside impact.',
    },
    validationMessage: 'Ensure operating and maintenance costs are accounted for in net savings.',
  },

  savings_coverage_ratio: {
    canonicalId: 'savings_coverage_ratio',
    canonicalLabel: 'Savings Coverage Ratio (SCR)',
    backendIdentifier: 'Awaiting technical confirmation',
    domain: 'investment',
    userLabel: 'Can the expected savings cover the loan payments?',
    shortExplanation:
      'Compares the project’s expected yearly net savings against its yearly loan payments (above 1.0x means expected savings exceed loan payments). Not a guarantee or credit score.',
    inputGuidance: {
      fieldQuestion: 'What loan amount, interest rate, and repayment period are proposed?',
      whatIsRequired: 'Proposed debt amount, tenor in months, and scheduled repayment terms.',
      example: 'Example: 1.18x means expected savings are 18% higher than annual loan payments.',
      whyNeeded:
        'Helps you and your lender check whether the upgrade’s own savings can support the proposed loan schedule.',
      isRequiredByDefault: false,
    },
    unit: 'Ratio (x)',
    resultExplanation: {
      howToReadResult:
        'Above 1.0x suggests expected project savings cover the loan; below 1.0x means other business cash would be needed.',
      whenMissing: 'Shown as "-- x" until project savings and loan repayment terms are provided.',
      estimateVsRecordedNote:
        'SCR measures project savings only—it is NOT DSCR (whole-business Debt Service Coverage Ratio) and does not provide loan approval.',
    },
    technicalDetail: {
      formalDefinition:
        'Savings Coverage Ratio (SCR) divides Net Projected Annual Savings by Annual Scheduled Debt Service for the project.',
      calculationBasis: 'Net Projected Savings (NGN/yr) / Annual Project Debt Service (NGN/yr)',
      assumptionsNote:
        'SCR ≠ DSCR. Root Score does not issue credit scores, predict loan default, or grant automatic loan approval.',
    },
    validationMessage: 'Review both Base and Conservative Downside SCR before taking financing.',
  },

  net_present_value: {
    canonicalId: 'net_present_value',
    canonicalLabel: 'Net Present Value (NPV)',
    backendIdentifier: 'Awaiting technical confirmation',
    domain: 'investment',
    userLabel: 'Estimated value of the investment over time',
    shortExplanation:
      'Estimated total profit the project could generate over its useful life after recovering the upfront cost and financing/time cost of money.',
    inputGuidance: {
      fieldQuestion: 'Over how many years will the equipment create savings?',
      whatIsRequired: 'Expected equipment life and cost-of-capital discount rate from backend appraisal.',
      example: 'Example: NGN 4,940,000 positive net value over the asset’s appraisal life.',
      whyNeeded:
        'Helps compare long-term value against putting that money to work elsewhere in the business.',
      isRequiredByDefault: false,
    },
    unit: 'NGN',
    resultExplanation: {
      howToReadResult:
        'A positive figure suggests expected long-term savings outweigh the upfront cost over time.',
      whenMissing: 'Shown as "-- NGN" until appraisal assumptions are submitted.',
      estimateVsRecordedNote:
        'Sensitive to discount rates, electricity tariffs, and seasonal harvest volumes—never guaranteed.',
    },
    technicalDetail: {
      formalDefinition:
        'Discounted sum of projected net cash savings over the project horizon minus initial investment outlay.',
      calculationBasis: 'Σ [Net Cash Flow_t / (1 + r)^t] - Initial CapEx (computed server-side).',
      assumptionsNote: 'Depends on discount rate, asset life, and conservative utilisation assumptions.',
    },
    validationMessage: 'Verify discount rate and useful-life assumptions in the scenario table.',
  },

  payback_period: {
    canonicalId: 'payback_period',
    canonicalLabel: 'Payback Period',
    backendIdentifier: 'Awaiting technical confirmation',
    domain: 'investment',
    userLabel: 'How long until savings repay the cost',
    shortExplanation:
      'Estimated years it takes for net operational savings to recover the upfront project cost.',
    inputGuidance: {
      fieldQuestion: 'Expected project cost and yearly net savings baseline.',
      whatIsRequired: 'Derived server-side from upfront project cost and annual net savings.',
      example: 'Example: 2.9 years under base assumptions; 4.1 years if savings drop 25%.',
      whyNeeded: 'Gives owners a clear timeframe for recovering cash spent on an upgrade.',
      isRequiredByDefault: false,
    },
    unit: 'Years',
    resultExplanation: {
      howToReadResult: 'Shorter payback periods recover capital faster and lower risk.',
      whenMissing: 'Shown as "-- yrs" until savings and cost inputs are evaluated.',
      estimateVsRecordedNote:
        'Compare Base and Conservative Downside payback to test slower harvest months.',
    },
    technicalDetail: {
      formalDefinition:
        'Time required for cumulative net projected operational savings to equal upfront CapEx.',
      calculationBasis: 'Computed by backend capital appraisal engine.',
      assumptionsNote: 'Check conservative downside scenario for sensitivity to lower throughput.',
    },
    validationMessage: 'Payback cannot be evaluated when net savings are zero or negative.',
  },

  // --- Future Task 4 Operational Input Concepts (Guided Form Prep) ---
  batch_raw_input_weight: {
    canonicalId: 'batch_raw_input_weight',
    canonicalLabel: 'Batch Defined Material Input Weight',
    backendIdentifier: 'Awaiting technical confirmation',
    domain: 'operational_input',
    userLabel: 'How many kilograms of raw crop went into this batch?',
    shortExplanation:
      'Total weight of primary raw materials (such as fresh cassava tubers or maize) fed into the processing batch.',
    inputGuidance: {
      fieldQuestion: 'How many kilograms of raw crop went into this batch?',
      whatIsRequired: 'Total raw material weight measured on your receiving or platform scale.',
      example: 'Example: 2,500 kg of peeled-ready cassava tubers.',
      whyNeeded:
        'Without knowing how much raw material started the batch, Root Score cannot calculate yield or loss rates.',
      isRequiredByDefault: true,
    },
    unit: 'kg',
    resultExplanation: {
      howToReadResult: 'Forms the denominator for yield and material loss percentages.',
      whenMissing: 'Batch yield cannot be calculated until starting weight is entered.',
      estimateVsRecordedNote: 'Attach a weighbridge or receiving ticket to classify as Documented.',
    },
    technicalDetail: {
      formalDefinition: 'Primary raw commodity mass entering a single production batch.',
      calculationBasis: 'Direct scale measurement in kilograms.',
      assumptionsNote: 'Do not include process water or packaging weight here.',
    },
    validationMessage: 'Please enter a starting weight above 0 kg (e.g., 2500).',
  },

  batch_saleable_output_weight: {
    canonicalId: 'batch_saleable_output_weight',
    canonicalLabel: 'Batch Saleable Finished Output Weight',
    backendIdentifier: 'Awaiting technical confirmation',
    domain: 'operational_input',
    userLabel: 'How many kilograms of sellable product did you get out?',
    shortExplanation:
      'Total weight of finished, quality-checked goods packed and ready to sell from this batch.',
    inputGuidance: {
      fieldQuestion: 'How many kilograms of sellable product did you get out?',
      whatIsRequired: 'Net packed weight of finished product (excluding peels, bran, or rejects).',
      example: 'Example: 1,850 kg of packaged cassava flour.',
      whyNeeded: 'Directly measures how much sellable food you recovered from your raw crop.',
      isRequiredByDefault: true,
    },
    unit: 'kg',
    resultExplanation: {
      howToReadResult: 'Used alongside starting weight to show batch yield.',
      whenMissing: 'Leave blank only while a batch is still in progress.',
      estimateVsRecordedNote: 'Count final packed bags × bag weight if bulk scale is unavailable.',
    },
    technicalDetail: {
      formalDefinition: 'Net mass of grade-compliant finished output per production batch.',
      calculationBasis: 'Packed bag count × unit net weight, or finished weighment.',
      assumptionsNote: 'Excludes animal-feed by-products and rejected material.',
    },
    validationMessage: 'Enter a valid non-negative finished output weight in kg.',
  },

  storage_spoilage_weight: {
    canonicalId: 'storage_spoilage_weight',
    canonicalLabel: 'Warehouse Inventory Spoilage Weight',
    backendIdentifier: 'Awaiting technical confirmation',
    domain: 'operational_input',
    userLabel: 'How many kilograms spoiled while in storage?',
    shortExplanation:
      'Weight of stored raw materials or finished stock written off because of heat, dampness, pests, or delays.',
    inputGuidance: {
      fieldQuestion: 'How many kilograms spoiled while in storage?',
      whatIsRequired: 'Weight of discarded stock and the storage condition or delay reason.',
      example: 'Example: 380 kg of tubers spoiled after waiting 4 days without cooling.',
      whyNeeded:
        'Builds the real loss evidence needed to test whether cold storage or drying upgrades pay for themselves.',
      isRequiredByDefault: true,
    },
    unit: 'kg',
    resultExplanation: {
      howToReadResult: 'Feeds Inventory Spoilage Rate and Cold Storage savings eligibility.',
      whenMissing: 'Zero spoilage should be recorded explicitly as 0 kg rather than left blank.',
      estimateVsRecordedNote: 'Supervisor tallies are tagged Self-reported unless disposal slips exist.',
    },
    technicalDetail: {
      formalDefinition: 'Mass of raw or finished inventory condemned during warehousing/holding.',
      calculationBasis: 'Direct disposal weight or spoiled bag/crate count conversion.',
      assumptionsNote: 'Separate from mid-line Production spoilage.',
    },
    validationMessage: 'Enter 0 or a positive spoiled weight in kg and select a reason.',
  },

  energy_usage_log: {
    canonicalId: 'energy_usage_log',
    canonicalLabel: 'Period Electricity & Fuel Consumption Log',
    backendIdentifier: 'Awaiting technical confirmation',
    domain: 'operational_input',
    userLabel: 'How much grid power and generator fuel did you use?',
    shortExplanation:
      'Electricity units (kWh) from your DisCo meter plus diesel or dryer fuel bought or burned during the period.',
    inputGuidance: {
      fieldQuestion: 'How much grid power and generator fuel did you use?',
      whatIsRequired:
        'Grid kWh from meter/bill (required where connected) and generator diesel litres or dryer fuel (optional if not used).',
      example: 'Example: 1,450 kWh grid electricity and 620 litres of diesel.',
      whyNeeded:
        'Separates grid costs from expensive backup diesel so solar or dryer upgrades can be evaluated accurately.',
      isRequiredByDefault: true,
    },
    unit: 'kWh · litres',
    resultExplanation: {
      howToReadResult: 'Combines with finished output tonnes to calculate Energy Intensity.',
      whenMissing: 'Energy Intensity shows "--" until utility or fuel records are entered.',
      estimateVsRecordedNote:
        'If generator run-hours are estimated from fuel spend, mark the entry as Estimated.',
    },
    technicalDetail: {
      formalDefinition:
        'Multi-source facility energy intake covering grid kWh, diesel litres, and thermal fuel.',
      calculationBasis: 'Aggregated and converted to kWh-equivalent server-side.',
      assumptionsNote: 'Optional fields may remain empty if a fuel source is not used at the plant.',
    },
    validationMessage: 'Enter non-negative electricity (kWh) or fuel (litres) values.',
  },
} as const satisfies Record<string, TerminologyEntry>;

export type TerminologyKey = keyof typeof TERMINOLOGY_DICTIONARY;

export function getTerminologyEntry(key: TerminologyKey): TerminologyEntry {
  return TERMINOLOGY_DICTIONARY[key];
}

export function listTerminologyByDomain(
  domain: TerminologyDomain,
): TerminologyEntry[] {
  return Object.values(TERMINOLOGY_DICTIONARY).filter(
    (entry) => entry.domain === domain,
  );
}
