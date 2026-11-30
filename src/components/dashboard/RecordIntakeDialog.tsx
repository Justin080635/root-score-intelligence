import { useState } from 'react';
import { ArrowRight, FileSpreadsheet, PlusCircle, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  TERMINOLOGY_DICTIONARY,
  type TerminologyKey,
} from '../../terminology/dictionary';
import { withWorkspaceMode } from '../../utils/navigation';
import { AlertBanner } from '../ui/AlertBanner';
import { FormField, SelectInput } from '../ui/FormElements';
import { AnimatedModalShell } from '../ui/MotionPrimitives';

export type IntakeDialogMode = 'record' | 'upload' | null;

interface RecordIntakeDialogProps {
  mode: IntakeDialogMode;
  isDemoActive?: boolean;
  onClose: () => void;
  onSwitchMode: (mode: 'record' | 'upload') => void;
}

const STREAM_ROUTES: Record<
  string,
  {
    label: string;
    shortName: string;
    route: string;
    description: string;
    inputKeys: TerminologyKey[];
  }
> = {
  operations: {
    label: 'Production Batch Log (Operations)',
    shortName: 'Operations',
    route: '/app/operations',
    description:
      'Log raw crops brought in, finished sellable product, normal peels/bran, and processing waste.',
    inputKeys: ['batch_raw_input_weight', 'batch_saleable_output_weight'],
  },
  inventory: {
    label: 'Storage & Spoilage Log (Inventory & Spoilage)',
    shortName: 'Inventory & Spoilage',
    route: '/app/inventory',
    description:
      'Log raw materials or finished stock stored and any bags or crates lost to spoilage.',
    inputKeys: ['storage_spoilage_weight'],
  },
  energy: {
    label: 'Power & Fuel Bills (Energy)',
    shortName: 'Energy',
    route: '/app/energy',
    description:
      'Log grid electricity meter readings, generator diesel litres, and dryer fuel receipts.',
    inputKeys: ['energy_usage_log'],
  },
};

export function RecordIntakeDialog({
  mode,
  isDemoActive = false,
  onClose,
  onSwitchMode,
}: RecordIntakeDialogProps) {
  const [selectedStream, setSelectedStream] = useState<string>('operations');

  const currentMode = mode ?? 'record';
  const activeStream = STREAM_ROUTES[selectedStream] ?? STREAM_ROUTES.operations;
  const targetRoute = withWorkspaceMode(
    currentMode === 'upload'
      ? `${activeStream.route}?import=csv`
      : activeStream.route,
    isDemoActive,
  );

  return (
    <AnimatedModalShell
      open={Boolean(mode)}
      onClose={onClose}
      labelledBy="record-intake-dialog-title"
      maxWidthClass="max-w-xl"
    >
      <div className="flex min-h-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-4 border-b border-[#DDE3DD] px-5 py-4 sm:px-6">
          <div>
            <h2
              id="record-intake-dialog-title"
              className="text-base font-semibold text-[#174B3A]"
            >
              {mode === 'record'
                ? 'Add a Business Record'
                : 'Upload Spreadsheets or Bills'}
            </h2>
            <p className="mt-1 text-xs text-[#65736C]">
              Choose which part of your operations you want to record and see
              what information is helpful to have ready.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close record intake dialog"
            className="flex h-8 w-8 items-center justify-center rounded-lg text-[#65736C] hover:bg-[#E9EFE8] hover:text-[#174B3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B3A]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="space-y-4 px-5 py-5 sm:px-6">
          <div className="flex items-center gap-1 rounded-lg border border-[#DDE3DD] bg-[#F7F6F0] p-1">
            <button
              type="button"
              onClick={() => onSwitchMode('record')}
              className={`flex flex-1 items-center justify-center gap-2 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                mode === 'record'
                  ? 'bg-[#174B3A] text-white'
                  : 'text-[#202B27] hover:bg-[#E9EFE8]'
              }`}
            >
              <PlusCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Add Record</span>
            </button>
            <button
              type="button"
              onClick={() => onSwitchMode('upload')}
              className={`flex flex-1 items-center justify-center gap-2 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                mode === 'upload'
                  ? 'bg-[#174B3A] text-white'
                  : 'text-[#202B27] hover:bg-[#E9EFE8]'
              }`}
            >
              <FileSpreadsheet className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Upload Data</span>
            </button>
          </div>

          <FormField
            id="intake-stream-select"
            label="Which area of your business are you updating?"
            hint={activeStream.description}
          >
            <SelectInput
              id="intake-stream-select"
              value={selectedStream}
              onChange={(e) => setSelectedStream(e.target.value)}
              options={Object.entries(STREAM_ROUTES).map(([key, item]) => ({
                value: key,
                label: item.label,
              }))}
            />
          </FormField>

          {/* Guided questions, units, examples, and why needed */}
          <div className="space-y-2.5 rounded-lg border border-[#DDE3DD] bg-[#F7F6F0]/70 p-3.5">
            <p className="text-xs font-semibold text-[#174B3A]">
              What you will be asked to enter:
            </p>
            {activeStream.inputKeys.map((key) => {
              const term = TERMINOLOGY_DICTIONARY[key];
              return (
                <div
                  key={key}
                  className="rounded-md border border-[#DDE3DD] bg-white p-3 text-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-[#202B27]">
                      {term.inputGuidance.fieldQuestion}
                    </span>
                    <span className="font-[family-name:var(--font-mono)] text-[11px] text-[#347C65]">
                      {term.inputGuidance.isRequiredByDefault
                        ? 'Required'
                        : 'Optional'}{' '}
                      · {term.unit}
                    </span>
                  </div>
                  <p className="mt-1 text-[#65736C]">
                    {term.inputGuidance.whatIsRequired}{' '}
                    <span className="font-medium text-[#202B27]">
                      {term.inputGuidance.example}
                    </span>
                  </p>
                  <p className="mt-1 text-[11px] text-[#65736C]">
                    Why we ask: {term.inputGuidance.whyNeeded}
                  </p>
                </div>
              );
            })}
          </div>

          {mode === 'upload' ? (
            <AlertBanner
              tone="info"
              title="CSV upload & validation preview ready in each module"
            >
              Open {activeStream.shortName} below to select a CSV spreadsheet,
              preview column mapping, review plain-language row errors, and test
              an import in temporary workspace memory.
            </AlertBanner>
          ) : (
            <AlertBanner
              tone="caution"
              title="Simulated in-memory forms (not saved to backend yet)"
            >
              Open {activeStream.shortName} below to enter records in temporary
              workspace memory. Updates immediately reflect on Business Overview
              readiness; permanent PostgreSQL persistence activates once backend
              endpoints are connected.
            </AlertBanner>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DDE3DD] bg-[#F7F6F0]/60 px-5 py-3.5 sm:px-6">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-[#DDE3DD] bg-white px-3.5 py-2 text-xs font-semibold text-[#202B27] hover:bg-[#E9EFE8]"
          >
            Close
          </button>
          <Link
            to={targetRoute}
            onClick={onClose}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#174B3A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#347C65]"
          >
            <span>
              {currentMode === 'upload'
                ? `Open CSV Import in ${activeStream.shortName}`
                : `Open ${activeStream.shortName} page`}
            </span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </AnimatedModalShell>
  );
}
