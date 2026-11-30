import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useReducedMotion } from 'motion/react';

interface CardCarouselProps<T> {
  items: T[];
  getKey: (item: T, index: number) => string;
  renderItem: (item: T, index: number, isActive: boolean) => ReactNode;
  ariaLabel: string;
  slideClassName?: string;
  headerLeft?: ReactNode;
  className?: string;
  controlledIndex?: number;
  onActiveIndexChange?: (index: number) => void;
}

export function CardCarousel<T>({
  items,
  getKey,
  renderItem,
  ariaLabel,
  slideClassName = 'basis-[88%] sm:basis-[68%] lg:basis-[56%]',
  headerLeft,
  className = '',
  controlledIndex,
  onActiveIndexChange,
}: CardCarouselProps<T>) {
  const trackRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [internalIndex, setInternalIndex] = useState(controlledIndex ?? 0);
  const prefersReducedMotion = useReducedMotion();

  const activeIndex =
    controlledIndex !== undefined ? controlledIndex : internalIndex;

  const updateIndex = useCallback(
    (next: number) => {
      setInternalIndex(next);
      onActiveIndexChange?.(next);
    },
    [onActiveIndexChange]
  );

  useEffect(() => {
    if (activeIndex >= items.length && items.length > 0) {
      updateIndex(0);
    }
  }, [activeIndex, items.length, updateIndex]);

  const scrollToSlide = useCallback(
    (index: number) => {
      const clamped = Math.max(0, Math.min(items.length - 1, index));
      const slideEl = slideRefs.current[clamped];
      const trackEl = trackRef.current;
      if (!slideEl || !trackEl) {
        updateIndex(clamped);
        return;
      }

      const leftOffset = slideEl.offsetLeft - trackEl.offsetLeft;
      trackEl.scrollTo({
        left: Math.max(0, leftOffset),
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
      updateIndex(clamped);
    },
    [items.length, prefersReducedMotion, updateIndex]
  );

  useEffect(() => {
    if (controlledIndex === undefined) return;
    const slideEl = slideRefs.current[controlledIndex];
    const trackEl = trackRef.current;
    if (!slideEl || !trackEl) return;
    const leftOffset = slideEl.offsetLeft - trackEl.offsetLeft;
    if (Math.abs(trackEl.scrollLeft - leftOffset) > 12) {
      trackEl.scrollTo({
        left: Math.max(0, leftOffset),
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
      });
    }
  }, [controlledIndex, prefersReducedMotion]);

  const handleTrackScroll = useCallback(() => {
    const trackEl = trackRef.current;
    if (!trackEl || items.length === 0) return;

    const trackLeft = trackEl.scrollLeft;
    let closestIndex = 0;
    let closestDistance = Number.POSITIVE_INFINITY;

    slideRefs.current.forEach((slideEl, idx) => {
      if (!slideEl) return;
      const offset = slideEl.offsetLeft - trackEl.offsetLeft;
      const distance = Math.abs(offset - trackLeft);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = idx;
      }
    });

    if (closestIndex !== activeIndex) {
      updateIndex(closestIndex);
    }
  }, [activeIndex, items.length, updateIndex]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      scrollToSlide(activeIndex + 1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      scrollToSlide(activeIndex - 1);
    }
  };

  if (items.length === 0) {
    return null;
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className={`rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B3A] ${className}`}
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0 flex-1">{headerLeft}</div>

        {items.length > 1 ? (
          <div className="flex items-center gap-2">
            <span className="mr-1 font-[family-name:var(--font-mono)] text-xs font-medium text-[#4A5851] tabular-nums">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(items.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous card"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#DDE3DD] bg-white text-[#174B3A] shadow-xs transition-all duration-150 hover:border-[#347C65] hover:bg-[#E9EFE8] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B3A]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex + 1)}
              disabled={activeIndex === items.length - 1}
              aria-label="Next card"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#DDE3DD] bg-white text-[#174B3A] shadow-xs transition-all duration-150 hover:border-[#347C65] hover:bg-[#E9EFE8] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B3A]"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        ) : null}
      </div>

      <div
        ref={trackRef}
        onScroll={handleTrackScroll}
        className="rs-no-scrollbar -mx-1 flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-2"
      >
        {items.map((item, idx) => (
          <div
            key={getKey(item, idx)}
            ref={(el) => {
              slideRefs.current[idx] = el;
            }}
            aria-roledescription="slide"
            aria-label={`Slide ${idx + 1} of ${items.length}`}
            className={`shrink-0 snap-start ${slideClassName}`}
          >
            {renderItem(item, idx, idx === activeIndex)}
          </div>
        ))}
      </div>

      {items.length > 1 ? (
        <div
          className="mt-2.5 flex items-center justify-center gap-1.5"
          aria-label="Carousel slide indicators"
        >
          {items.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={getKey(item, idx)}
                type="button"
                onClick={() => scrollToSlide(idx)}
                aria-label={`Go to card ${idx + 1}`}
                aria-current={active ? 'true' : undefined}
                className={`h-2 rounded-full transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B3A] ${
                  active
                    ? 'w-7 bg-[#174B3A]'
                    : 'w-2 bg-[#B9CDC4] hover:bg-[#347C65]'
                }`}
              />
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
