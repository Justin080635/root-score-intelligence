import { useEffect, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  MOTION_DURATIONS,
  MOTION_EASE,
  MOTION_TRANSITION_OVERLAY,
} from '../../theme/motion';

interface CollapsiblePanelProps {
  open: boolean;
  children: ReactNode;
  className?: string;
}

export function CollapsiblePanel({
  open,
  children,
  className = '',
}: CollapsiblePanelProps) {
  return (
    <AnimatePresence initial={false}>
      {open ? (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: MOTION_DURATIONS.card, ease: MOTION_EASE }}
          className={`overflow-hidden ${className}`}
        >
          {children}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

interface AnimatedModalShellProps {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  maxWidthClass?: string;
  children: ReactNode;
}

export function AnimatedModalShell({
  open,
  onClose,
  labelledBy,
  maxWidthClass = 'max-w-xl',
  children,
}: AnimatedModalShellProps) {
  useEffect(() => {
    if (!open) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onEsc);
    return () => document.removeEventListener('keydown', onEsc);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby={labelledBy}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: MOTION_EASE }}
            className="fixed inset-0 bg-[#202B27]/45 backdrop-blur-[2px]"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.985 }}
            transition={MOTION_TRANSITION_OVERLAY}
            className={`relative z-10 flex max-h-[92vh] w-full flex-col overflow-hidden rounded-2xl border border-[#DDE3DD] bg-white shadow-[0_24px_48px_rgba(23,75,58,0.16)] ${maxWidthClass}`}
          >
            {children}
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}

interface AnimatedDrawerShellProps {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  children: ReactNode;
}

export function AnimatedDrawerShell({
  open,
  onClose,
  labelledBy,
  children,
}: AnimatedDrawerShellProps) {
  useEffect(() => {
    if (!open) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onEsc);
    return () => document.removeEventListener('keydown', onEsc);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open ? (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby={labelledBy}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: MOTION_EASE }}
            className="fixed inset-0 bg-[#202B27]/40 backdrop-blur-[2px]"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={MOTION_TRANSITION_OVERLAY}
            className="relative z-10 flex h-full w-full max-w-xl flex-col border-l border-[#DDE3DD] bg-white shadow-[-12px_0_36px_rgba(23,75,58,0.12)]"
          >
            {children}
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
