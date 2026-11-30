import { useEffect, type ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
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
  const prefersReducedMotion = useReducedMotion();

  return (
    <AnimatePresence initial={false}>
      {open ? (
        <motion.div
          initial={
            prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }
          }
          animate={{ opacity: 1, height: 'auto' }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: MOTION_DURATIONS.card, ease: MOTION_EASE }
          }
          className={`overflow-hidden ${className}`}
        >
          {children}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

interface AnimatedTabPanelProps {
  activeKey: string;
  children: ReactNode;
  className?: string;
}

export function AnimatedTabPanel({
  activeKey,
  children,
  className = '',
}: AnimatedTabPanelProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={activeKey}
        initial={
          prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 6 }
        }
        animate={{ opacity: 1, y: 0 }}
        exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : { duration: MOTION_DURATIONS.micro, ease: MOTION_EASE }
        }
        className={className}
      >
        {children}
      </motion.div>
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
  const prefersReducedMotion = useReducedMotion();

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
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.18, ease: MOTION_EASE }
            }
            className="fixed inset-0 bg-[#174B3A]/35 backdrop-blur-[5px]"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, y: 12, scale: 0.985 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 8, scale: 0.985 }
            }
            transition={
              prefersReducedMotion ? { duration: 0 } : MOTION_TRANSITION_OVERLAY
            }
            className={`relative z-10 flex max-h-[92vh] w-full flex-col overflow-hidden rounded-[22px] border border-[#DDE3DD] bg-[#FFFFFF] shadow-[0_28px_64px_-12px_rgba(15,51,39,0.28)] ring-1 ring-black/5 ${maxWidthClass}`}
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
  const prefersReducedMotion = useReducedMotion();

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
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.18, ease: MOTION_EASE }
            }
            className="fixed inset-0 bg-[#174B3A]/35 backdrop-blur-[5px]"
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.div
            initial={prefersReducedMotion ? { x: 0 } : { x: '100%' }}
            animate={{ x: 0 }}
            exit={prefersReducedMotion ? { x: 0 } : { x: '100%' }}
            transition={
              prefersReducedMotion ? { duration: 0 } : MOTION_TRANSITION_OVERLAY
            }
            className="relative z-10 flex h-full w-full max-w-xl flex-col border-l border-[#DDE3DD] bg-[#FFFFFF] shadow-[-20px_0_52px_-12px_rgba(15,51,39,0.22)]"
          >
            {children}
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
