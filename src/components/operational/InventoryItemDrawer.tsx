import { ArrowLeftRight, AlertTriangle, PackageMinus, SlidersHorizontal, X } from 'lucide-react';
import type { InventoryItem, InventoryMovement } from '../../types/operational';
import {
  MASS_UNIT_LABELS,
  MATERIAL_CATEGORY_LABELS,
  STOCK_STATUS_LABELS,
  STORAGE_LOCATION_LABELS,
  formatOptionalQuantity,
} from '../../utils/operationalValidation';
import { AnimatedDrawerShell } from '../ui/MotionPrimitives';
import { OperationalEvidenceBadge } from './OperationalUiPrimitives';
import type { InventoryActionKind } from './InventoryActionModal';

interface InventoryItemDrawerProps {
  item: InventoryItem | null;
  movements: InventoryMovement[];
  onClose: () => void;
  onStartAction: (action: Exclude<InventoryActionKind, null>, item: InventoryItem) => void;
  onStartSpoilage: (item: InventoryItem) => void;
}

export function InventoryItemDrawer({
  item,
  movements,
  onClose,
  onStartAction,
  onStartSpoilage,
}: InventoryItemDrawerProps) {
  const relatedMovements = item
    ? movements.filter(
        (m) => m.inventoryItemId === item.id || m.materialName === item.materialName,
      )
    : [];

  return (
    <AnimatedDrawerShell
      open={Boolean(item)}
      onClose={onClose}
      labelledBy="inventory-detail-title"
    >
      {item ? (
        <>
          <div className="flex items-start justify-between gap-4 border-b border-[#DDE3DD] px-5 py-4 sm:px-6">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#347C65]">
              {MATERIAL_CATEGORY_LABELS[item.category]} · {STORAGE_LOCATION_LABELS[item.location]}
            </p>
            <h2
              id="inventory-detail-title"
              className="mt-0.5 text-base font-semibold text-[#174B3A]"
            >
              {item.materialName}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close inventory details"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-[#65736C] hover:bg-[#E9EFE8] hover:text-[#174B3A]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5 sm:px-6">
          <div className="grid grid-cols-2 gap-3 rounded-xl border border-[#DDE3DD] bg-[#F7F6F0] p-4 text-xs">
            <div>
              <p className="text-[#65736C]">Quantity on hand</p>
              <p className="mt-1 font-[family-name:var(--font-mono)] text-lg font-semibold text-[#174B3A] tabular-nums">
                {formatOptionalQuantity(item.quantityOnHand, MASS_UNIT_LABELS[item.unit])}
              </p>
            </div>
            <div>
              <p className="text-[#65736C]">Stock status</p>
              <p className="mt-1 font-semibold text-[#202B27]">
                {STOCK_STATUS_LABELS[item.stockStatus]}
              </p>
            </div>
            <div>
              <p className="text-[#65736C]">Storage area</p>
              <p className="mt-1 font-medium text-[#202B27]">
                {STORAGE_LOCATION_LABELS[item.location]}
                {item.locationDetail ? ` (${item.locationDetail})` : ''}
              </p>
            </div>
            <div>
              <p className="text-[#65736C]">Latest receipt date</p>
              <p className="mt-1 font-[family-name:var(--font-mono)] text-[#202B27]">
                {item.receiptDate}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div>
              <span className="text-[#65736C]">Supplier / reference: </span>
              <span className="font-[family-name:var(--font-mono)] text-[#202B27]">
                {item.supplierOrReference || 'Not recorded'}
              </span>
            </div>
            <OperationalEvidenceBadge status={item.evidenceStatus} />
          </div>

          {item.notes ? (
            <p className="rounded-lg border border-[#DDE3DD] bg-white px-3.5 py-2.5 text-xs text-[#65736C]">
              {item.notes}
            </p>
          ) : null}

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                onClose();
                onStartAction('transfer', item);
              }}
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-[#DDE3DD] bg-white px-3 text-xs font-semibold text-[#174B3A] hover:bg-[#E9EFE8]"
            >
              <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Transfer Location</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onStartAction('consumption', item);
              }}
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-[#DDE3DD] bg-white px-3 text-xs font-semibold text-[#174B3A] hover:bg-[#E9EFE8]"
            >
              <PackageMinus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Record Consumption</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onStartAction('adjustment', item);
              }}
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-[#DDE3DD] bg-white px-3 text-xs font-semibold text-[#202B27] hover:bg-[#F7F6F0]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Adjust Stock</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onStartSpoilage(item);
              }}
              className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border border-[#C96C55]/45 bg-[#FBF0ED] px-3 text-xs font-semibold text-[#8F3824] hover:bg-[#F8E2DC]"
            >
              <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Record Spoilage</span>
            </button>
          </div>

          <section className="border-t border-[#DDE3DD] pt-4">
            <h3 className="text-xs font-semibold tracking-wide text-[#202B27]">
              Movement history ({relatedMovements.length})
            </h3>
            {relatedMovements.length === 0 ? (
              <p className="mt-2 text-xs text-[#65736C]">
                No movement history recorded for this material yet.
              </p>
            ) : (
              <ul className="mt-2 divide-y divide-[#DDE3DD] rounded-lg border border-[#DDE3DD]">
                {relatedMovements.map((mov) => (
                  <li key={mov.id} className="px-3.5 py-2.5 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-semibold capitalize text-[#202B27]">
                        {mov.movementType}
                      </span>
                      <span className="font-[family-name:var(--font-mono)] font-semibold text-[#174B3A] tabular-nums">
                        {formatOptionalQuantity(mov.quantity, MASS_UNIT_LABELS[mov.unit])}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-[#65736C]">
                      {mov.date} · Ref: {mov.reference}
                      {mov.originLocation && mov.destinationLocation
                        ? ` · ${STORAGE_LOCATION_LABELS[mov.originLocation]} → ${STORAGE_LOCATION_LABELS[mov.destinationLocation]}`
                        : ''}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
        </>
      ) : null}
    </AnimatedDrawerShell>
  );
}
