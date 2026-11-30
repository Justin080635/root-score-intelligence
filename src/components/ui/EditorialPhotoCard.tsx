import { useState } from 'react';
import { Factory } from 'lucide-react';
import type { EditorialPhotoAsset } from '../../types/foundation';

interface EditorialPhotoCardProps {
  photo: EditorialPhotoAsset;
  aspectClass?: string;
}

export function EditorialPhotoCard({
  photo,
  aspectClass = 'aspect-[16/9]',
}: EditorialPhotoCardProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className="flex h-full flex-col overflow-hidden rounded-xl border border-[#DDE3DD] bg-white">
      <div
        className={`relative w-full flex-1 overflow-hidden bg-[#E9EFE8] ${aspectClass}`}
      >
        {!hasError ? (
          <img
            src={photo.src}
            alt={photo.alt}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 p-6 text-center text-[#174B3A]">
            <Factory className="h-6 w-6" aria-hidden="true" />
            <span className="text-xs font-medium">{photo.locationLabel}</span>
          </div>
        )}
      </div>
      <figcaption className="border-t border-[#DDE3DD] px-4 py-3 sm:px-5">
        <p className="text-xs font-semibold text-[#174B3A]">
          {photo.locationLabel}
        </p>
        <p className="mt-0.5 text-xs leading-relaxed text-[#65736C]">
          {photo.caption}
        </p>
      </figcaption>
    </figure>
  );
}
