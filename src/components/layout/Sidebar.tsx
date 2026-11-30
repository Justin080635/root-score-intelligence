import { PanelLeftClose, PanelLeftOpen, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { MOTION_EASE, MOTION_TRANSITION_OVERLAY } from '../../theme/motion';
import type { NavSection, WorkspaceIdentity } from '../../types/foundation';
import { withWorkspaceMode } from '../../utils/navigation';
import { BrandMark, BrandWordmark } from '../ui/BrandMark';
import { Navigation } from './Navigation';

interface SidebarProps {
  sections: NavSection[];
  workspace: WorkspaceIdentity;
  collapsed: boolean;
  onToggleCollapse: () => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  isDemoActive?: boolean;
}

export function Sidebar({
  sections,
  workspace,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  isDemoActive = false,
}: SidebarProps) {
  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        aria-label="Workspace sidebar"
        className={`hidden shrink-0 flex-col border-r border-[#DDE3DD] bg-[#F7F6F0] transition-[width] duration-200 ease-out lg:flex ${
          collapsed ? 'w-[72px]' : 'w-[248px]'
        }`}
      >
        <div
          className={`flex h-[72px] items-center border-b border-[#DDE3DD] ${
            collapsed ? 'justify-center px-2' : 'justify-between px-4'
          }`}
        >
          <Link
            to={withWorkspaceMode('/app', isDemoActive)}
            className="min-w-0 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B3A]"
            aria-label="Root Score Workspace Overview"
          >
            {collapsed ? (
              <BrandMark className="h-8 w-8 shrink-0" />
            ) : (
              <BrandWordmark />
            )}
          </Link>

          {!collapsed ? (
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label="Collapse sidebar"
              title="Collapse sidebar"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#65736C] transition-colors duration-150 hover:bg-[#E9EFE8] hover:text-[#174B3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B3A]"
            >
              <PanelLeftClose className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}
        </div>

        {collapsed ? (
          <div className="flex justify-center border-b border-[#DDE3DD] py-2.5">
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label="Expand sidebar"
              title="Expand sidebar"
              className="flex h-9 w-9 items-center justify-center rounded-lg text-[#65736C] transition-colors duration-150 hover:bg-[#E9EFE8] hover:text-[#174B3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B3A]"
            >
              <PanelLeftOpen className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        ) : null}

        <div className="flex-1 overflow-y-auto px-3 py-5">
          <Navigation sections={sections} collapsed={collapsed} />
        </div>

        {!collapsed ? (
          <div className="border-t border-[#DDE3DD] bg-[#E9EFE8]/60 px-4 py-3.5">
            <p className="truncate text-xs font-semibold text-[#202B27]">
              {workspace.businessName}
            </p>
            <p className="mt-0.5 flex items-center gap-1.5 truncate text-[11px] text-[#65736C]">
              <span className="font-[family-name:var(--font-mono)] text-[#174B3A]">
                {workspace.workspaceReferenceId}
              </span>
              <span aria-hidden="true">·</span>
              <span className="truncate">{workspace.locationLabel}</span>
            </p>
          </div>
        ) : null}
      </aside>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {mobileOpen ? (
          <div
            className="fixed inset-0 z-50 flex lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation drawer"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18, ease: MOTION_EASE }}
              className="fixed inset-0 bg-[#202B27]/45 backdrop-blur-[2px]"
              onClick={onCloseMobile}
              aria-hidden="true"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={MOTION_TRANSITION_OVERLAY}
              className="relative z-10 flex h-full w-72 max-w-[85vw] flex-col border-r border-[#DDE3DD] bg-[#F7F6F0] shadow-xl"
            >
              <div className="flex h-16 items-center justify-between border-b border-[#DDE3DD] px-4">
                <Link
                  to={withWorkspaceMode('/app', isDemoActive)}
                  onClick={onCloseMobile}
                  className="min-w-0"
                  aria-label="Root Score Workspace Overview"
                >
                  <BrandWordmark />
                </Link>
                <button
                  type="button"
                  onClick={onCloseMobile}
                  aria-label="Close navigation menu"
                  className="flex h-10 w-10 items-center justify-center rounded-lg text-[#65736C] hover:bg-[#E9EFE8] hover:text-[#174B3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B3A]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-3 py-5">
                <Navigation
                  sections={sections}
                  collapsed={false}
                  onNavigate={onCloseMobile}
                />
              </div>

              <div className="border-t border-[#DDE3DD] bg-[#E9EFE8]/60 px-4 py-3.5">
                <p className="truncate text-xs font-semibold text-[#202B27]">
                  {workspace.businessName}
                </p>
                <p className="mt-0.5 truncate text-[11px] text-[#65736C]">
                  <span className="font-[family-name:var(--font-mono)] text-[#174B3A]">
                    {workspace.workspaceReferenceId}
                  </span>{' '}
                  · {workspace.sectorLabel}
                </p>
              </div>
            </motion.aside>
          </div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
