import { useState } from 'react';
import { Check, Download, Lock, SlidersHorizontal } from 'lucide-react';
import { AlertBanner } from '../components/ui/AlertBanner';
import { Card, CardContent, CardHeader } from '../components/ui/Card';
import { FormField, SelectInput } from '../components/ui/FormElements';
import { PageHeader } from '../components/ui/PageHeader';
import { useBusinessProfile } from '../services/businessProfileService';
import type { CsvDatasetType } from '../types/operational';
import { buildSampleCsvTemplate } from '../utils/csvImport';

function downloadCsvFile(fileName: string, content: string): void {
  const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = fileName;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

const TEMPLATE_ITEMS: {
  type: CsvDatasetType;
  fileName: string;
  title: string;
  description: string;
}[] = [
  {
    type: 'production',
    fileName: 'root-score-production-template.csv',
    title: 'Production Batch Log Template',
    description:
      'Includes batch reference, date, product SKU, defined intake kg, saleable output, by-products, and process loss columns.',
  },
  {
    type: 'inventory',
    fileName: 'root-score-inventory-template.csv',
    title: 'Inventory & Stock Lot Template',
    description:
      'Includes material name, category, quantity on hand, explicit UOM (kg, tonnes, bags_50kg, crates_25kg), location, and receipt date.',
  },
  {
    type: 'energy',
    fileName: 'root-score-energy-template.csv',
    title: 'Power & Fuel Log Template',
    description:
      'Enforces carrier-specific units (kWh for grid/generator electricity, litres for diesel/petrol, kg or litres for LPG) and stage tags.',
  },
];

export function SettingsPage() {
  const { syncedWorkspaceIdentity } = useBusinessProfile();

  const [massDisplay, setMassDisplay] = useState('kg');
  const [fiscalStartMonth, setFiscalStartMonth] = useState('january');
  const [recentDownload, setRecentDownload] = useState<string | null>(null);

  const handleDownloadTemplate = (type: CsvDatasetType, fileName: string) => {
    const csvContent = buildSampleCsvTemplate(type);
    downloadCsvFile(fileName, csvContent);
    setRecentDownload(fileName);
  };

  return (
    <div className="space-y-6">
      <PageHeader
        kicker={`${syncedWorkspaceIdentity.businessName} · Workspace Standards`}
        title="Settings & Data Standards"
        description="Review measurement conventions, carrier unit separation safeguards, and download standardised CSV templates for operational logging."
        metaItems={[
          'Reporting currency: NGN (Nigerian Naira)',
          'Strict unit separation active',
        ]}
      />

      <AlertBanner tone="info" title="Local preference preview · Backend persistence pending">
        Measurement display preferences changed here apply in your current browser session only until workspace settings APIs are connected.
      </AlertBanner>

      {/* Measurement & Accounting Standards */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-7" radius="feature">
          <CardHeader
            title="Measurement & Reporting Conventions"
            description="Standardised unit rules ensure material balances and energy logs never mix incompatible units."
          />
          <CardContent className="space-y-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <FormField
                id="settings-currency"
                label="Primary Reporting Currency"
                hint="Aligned to Nigerian SME operational & financing context."
              >
                <SelectInput
                  id="settings-currency"
                  value="NGN"
                  disabled
                  onChange={() => {}}
                  options={[{ value: 'NGN', label: 'NGN — Nigerian Naira' }]}
                />
              </FormField>

              <FormField
                id="settings-mass-display"
                label="Preferred Mass Summary Unit"
                hint="Individual logs retain their original unit (kg, bags, crates)."
              >
                <SelectInput
                  id="settings-mass-display"
                  value={massDisplay}
                  onChange={(e) => setMassDisplay(e.target.value)}
                  options={[
                    { value: 'kg', label: 'Kilograms (kg)' },
                    { value: 'tonnes', label: 'Metric tonnes (t)' },
                  ]}
                />
              </FormField>

              <FormField
                id="settings-fiscal-window"
                label="Default Fiscal Year Start"
                hint="Aligns quarterly Q1–Q4 reporting windows."
              >
                <SelectInput
                  id="settings-fiscal-window"
                  value={fiscalStartMonth}
                  onChange={(e) => setFiscalStartMonth(e.target.value)}
                  options={[
                    { value: 'january', label: 'January – December' },
                    { value: 'april', label: 'April – March' },
                    { value: 'july', label: 'July – June' },
                  ]}
                />
              </FormField>

              <div className="rounded-xl border border-[#C5D5CA] bg-[#E9EFE8]/60 p-3.5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#174B3A]">
                  <Lock className="h-3.5 w-3.5 text-[#347C65]" aria-hidden="true" />
                  <span>Energy Carrier Separation</span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#202B27]">
                  Grid electricity (<span className="font-[family-name:var(--font-mono)]">kWh</span>), diesel (<span className="font-[family-name:var(--font-mono)]">litres</span>), and LPG (<span className="font-[family-name:var(--font-mono)]">kg/L</span>) are locked in distinct units—never blended on the frontend.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-5" tone="warm" radius="feature">
          <CardHeader
            title="Active Governance Rules"
            description="Built-in safeguards protecting SME financial and audit credibility."
          />
          <CardContent className="space-y-3 text-xs leading-relaxed text-[#202B27]">
            <div className="flex items-start gap-2.5 border-b border-[#DDE3DD] pb-3">
              <SlidersHorizontal className="mt-0.5 h-4 w-4 shrink-0 text-[#347C65]" aria-hidden="true" />
              <div>
                <p className="font-semibold text-[#174B3A]">Draft batches never default to zero</p>
                <p className="mt-0.5 text-[#65736C]">
                  In-progress batches stay flagged as draft rather than recording false 0 kg output.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5 border-b border-[#DDE3DD] pb-3">
              <SlidersHorizontal className="mt-0.5 h-4 w-4 shrink-0 text-[#347C65]" aria-hidden="true" />
              <div>
                <p className="font-semibold text-[#174B3A]">By-products kept distinct from waste</p>
                <p className="mt-0.5 text-[#65736C]">
                  Peels, bran, and husks sold for animal feed remain separate from avoidable waste.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <SlidersHorizontal className="mt-0.5 h-4 w-4 shrink-0 text-[#347C65]" aria-hidden="true" />
              <div>
                <p className="font-semibold text-[#174B3A]">No automated backend formulas in UI</p>
                <p className="mt-0.5 text-[#65736C]">
                  Yield percentages, kWh-equivalent conversions, and investment SCR wait for server calculation.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Downloadable CSV Templates */}
      <Card radius="feature">
        <CardHeader
          title="Downloadable CSV Operational Templates"
          description="Use these ready-to-fill templates to prepare shift logs, stock sheets, and energy bills for CSV validation and import."
        />
        <CardContent className="space-y-4">
          {recentDownload ? (
            <div className="flex items-center gap-2 rounded-xl border border-[#347C65]/40 bg-[#E9EFE8] px-4 py-2.5 text-xs font-medium text-[#174B3A]">
              <Check className="h-4 w-4 text-[#347C65]" aria-hidden="true" />
              <span>Downloaded {recentDownload}</span>
            </div>
          ) : null}

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {TEMPLATE_ITEMS.map((item) => (
              <div
                key={item.type}
                className="flex flex-col justify-between rounded-2xl border border-[#DDE3DD] bg-[#FAF9F5] p-5"
              >
                <div>
                  <h3 className="text-sm font-semibold text-[#174B3A]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#65736C]">
                    {item.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDownloadTemplate(item.type, item.fileName)}
                  className="mt-4 inline-flex h-9 items-center justify-center gap-2 rounded-xl border border-[#DDE3DD] bg-white px-3.5 text-xs font-semibold text-[#174B3A] transition-colors hover:border-[#347C65] hover:bg-[#E9EFE8] whitespace-nowrap"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download CSV template</span>
                </button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
