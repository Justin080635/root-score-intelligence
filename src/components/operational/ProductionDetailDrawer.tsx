import { useEffect, useState } from 'react';
import { Pencil, Trash2, X } from 'lucide-react';
import type { ProductionBatchRecord } from '../../types/operational';
import {
  LOSS_CATEGORY_META,
  MASS_UNIT_LABELS,
  formatOptionalQuantity,
  summarizeEnteredBatchMasses,
} from '../../utils/operationalValidation';
import { AnimatedDrawerShell } from '../ui/MotionPrimitives';
import { OperationalEvidenceBadge } from './OperationalUiPrimitives';

interface ProductionDetailDrawerProps {
  record: ProductionBatchRecord | null;
  onClose: () => void;
  onEdit: (record: ProductionBatchRecord) => void;
  onDelete: (id: string) => void;
}

export function ProductionDetailDrawer({
  record,
  onClose,
  onEdit,
  onDelete,
}: ProductionDetailDrawerProps) {
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    setConfirmDelete(false);
  }, [record?.id]);

  const massSummary = record ? summarizeEnteredBatchMasses(record) : null;

  return (
    <AnimatedDrawerShell
      open={Boolean(record)}
      onClose={onClose}
      labelledBy="production-detail-title"
    >
      {record && massSummary ? (
        <>
          <div className="flex items-start justify-between gap-4 border-b border-[#DDE3DD] px-5 py-4 sm:px-6">
          <div>
            <p className="font-[family-name:var(--font-mono)] text-xs text-[#347C65]">
              {record.batchReference} · {record.skuCode}
            </p>
            <h2
              id="production-detail-title"
              className="mt-0.5 text-base font-semibold text-[#174B3A]"
            >
              {record.productName}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close batch details"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-[#65736C] hover:bg-[#E9EFE8] hover:text-[#174B3A]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#DDE3DD] bg-[#F7F6F0] px-4 py-3 text-xs">
            <div>
              <span className="text-[#65736C]">Production date: </span>
              <span className="font-[family-name:var(--font-mono)] font-semibold text-[#202B27]">
                {record.productionDate}
              </span>
            </div>
            <OperationalEvidenceBadge status={record.evidenceStatus} />
          </div>

          <section>
            <h3 className="text-xs font-semibold tracking-wide text-[#202B27]">
              Materials used
            </h3>
            <ul className="mt-2 divide-y divide-[#DDE3DD] rounded-lg border border-[#DDE3DD]">
              {record.materialsUsed.map((m) => (
                <li
                  key={m.id}
                  className="flex items-center justify-between px-3.5 py-2.5 text-xs"
                >
                  <span className="font-medium text-[#202B27]">{m.materialName}</span>
                  <span className="font-[family-name:var(--font-mono)] font-semibold text-[#202B27] tabular-nums">
                    {formatOptionalQuantity(m.quantity, MASS_UNIT_LABELS[m.unit])}
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3 className="text-xs font-semibold tracking-wide text-[#202B27]">
              Saleable output &amp; by-products
            </h3>
            <div className="mt-2 space-y-2 rounded-lg border border-[#DDE3DD] bg-white p-3.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-[#65736C]">Saleable finished output</span>
                <span className="font-[family-name:var(--font-mono)] font-semibold text-[#174B3A] tabular-nums">
                  {formatOptionalQuantity(
                    record.saleableOutput.quantity,
                    MASS_UNIT_LABELS[record.saleableOutput.unit],
                  )}
                </span>
              </div>
              {record.saleableOutput.packCountNote ? (
                <p className="text-[11px] text-[#65736C]">
                  Packing note: {record.saleableOutput.packCountNote}
                </p>
              ) : null}

              {record.byProducts.length > 0 ? (
                <div className="border-t border-[#DDE3DD] pt-2">
                  <p className="font-medium text-[#174B3A]">
                    Unavoidable by-products (not waste)
                  </p>
                  {record.byProducts.map((bp) => (
                    <div
                      key={bp.id}
                      className="mt-1 flex items-center justify-between text-[#202B27]"
                    >
                      <span>{bp.description}</span>
                      <span className="font-[family-name:var(--font-mono)] tabular-nums">
                        {formatOptionalQuantity(bp.quantity, MASS_UNIT_LABELS[bp.unit])}
                      </span>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          </section>

          <section>
            <h3 className="text-xs font-semibold tracking-wide text-[#202B27]">
              Recorded losses &amp; variances
            </h3>
            {record.losses.length === 0 ? (
              <p className="mt-2 text-xs text-[#65736C]">
                No production losses or rejections logged for this batch.
              </p>
            ) : (
              <ul className="mt-2 space-y-2">
                {record.losses.map((loss) => (
                  <li
                    key={loss.id}
                    className="rounded-lg border border-[#DDE3DD] bg-[#F7F6F0]/60 p-3 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold text-[#8F3824]">
                        {LOSS_CATEGORY_META[loss.category].label}
                      </span>
                      <span className="font-[family-name:var(--font-mono)] font-semibold text-[#202B27] tabular-nums">
                        {formatOptionalQuantity(loss.quantity, MASS_UNIT_LABELS[loss.unit])}
                      </span>
                    </div>
                    <p className="mt-1 text-[#65736C]">{loss.description}</p>
                  </li>
                ))}
              </ul>
            )}

            {massSummary.unaccountedDifferenceKg !== null &&
            massSummary.unaccountedDifferenceKg > 0 ? (
              <p className="mt-2 rounded-lg border border-[#DDE3DD] bg-[#F7F6F0] px-3 py-2 text-[11px] text-[#65736C]">
                Unaccounted weight difference:{' '}
                <strong className="font-[family-name:var(--font-mono)] text-[#202B27]">
                  {massSummary.unaccountedDifferenceKg.toLocaleString('en-NG')} kg
                </strong>{' '}
                (kept separate—never classified as confirmed waste automatically).
              </p>
            ) : null}
          </section>

          <section className="space-y-2 border-t border-[#DDE3DD] pt-4 text-xs">
            <div>
              <span className="font-semibold text-[#202B27]">Evidence reference: </span>
              <span className="font-[family-name:var(--font-mono)] text-[#65736C]">
                {record.evidenceReference || 'None attached'}
              </span>
            </div>
            <div>
              <span className="font-semibold text-[#202B27]">Notes: </span>
              <span className="text-[#65736C]">
                {record.notes || 'No supervisor notes added.'}
              </span>
            </div>
          </section>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DDE3DD] bg-[#F7F6F0]/70 px-5 py-3.5 sm:px-6">
          {confirmDelete ? (
            <div className="flex items-center gap-2 text-xs">
              <span className="font-semibold text-[#8F3824]">Delete demo batch?</span>
              <button
                type="button"
                onClick={() => {
                  onDelete(record.id);
                  onClose();
                }}
                className="rounded-md bg-[#8F3824] px-2.5 py-1 font-semibold text-white hover:bg-[#C96C55]"
              >
                Confirm Delete
              </button>
              <button
                type="button"
                onClick={() => setConfirmDelete(false)}
                className="px-2 py-1 text-[#65736C] hover:text-[#202B27]"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmDelete(true)}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#C96C55]/45 bg-white px-3 text-xs font-semibold text-[#8F3824] hover:bg-[#FBF0ED]"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Delete</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              onClose();
              onEdit(record);
            }}
            className="inline-flex h-9 items-center gap-1.5 rounded-xl bg-[#174B3A] px-4 text-xs font-semibold text-white hover:bg-[#347C65]"
          >
            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Edit Batch</span>
          </button>
        </div>
        </>
      ) : null}
    </AnimatedDrawerShell>
  );
}
