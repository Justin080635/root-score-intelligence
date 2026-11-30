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

function getWorkspaceInitials(name: string): string {
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return 'RS';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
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
  const initials = getWorkspaceInitials(workspace.businessName);

  return (
    <>
      {/* Desktop Deep Root Forest Navigation Rail */}
      <aside
        aria-label="Workspace sidebar"
        className={`rs-nav-rail sticky top-0 hidden h-screen shrink-0 flex-col border-r border-white/10 text-white transition-[width] duration-200 ease-out lg:flex ${
          collapsed ? 'w-[80px]' : 'w-[252px]'
        }`}
      >
        <div
          className={`flex h-[72px] shrink-0 items-center border-b border-white/10 ${
            collapsed ? 'justify-center px-2' : 'justify-between px-4'
          }`}
        >
          <Link
            to={withWorkspaceMode('/app', isDemoActive)}
            className="min-w-0 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6D65A]"
            aria-label="Root Score Workspace Overview"
          >
            {collapsed ? (
              <BrandMark className="h-8 w-8 shrink-0" tone="light" />
            ) : (
              <BrandWordmark tone="light" />
            )}
          </Link>

          {!collapsed ? (
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label="Collapse sidebar"
              title="Collapse sidebar"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#E9EFE8]/75 transition-colors duration-150 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6D65A]"
            >
              <PanelLeftClose className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : null}
        </div>

        {collapsed ? (
          <div className="flex shrink-0 justify-center border-b border-white/10 py-2.5">
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label="Expand sidebar"
              title="Expand sidebar"
              className="flex h-9 w-9 items-center justify-center rounded-lg text-[#E9EFE8]/80 transition-colors duration-150 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6D65A]"
            >
              <PanelLeftOpen className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        ) : null}

        <div className="rs-no-scrollbar flex-1 overflow-y-auto px-3 py-5">
          <Navigation sections={sections} collapsed={collapsed} />
        </div>

        <div className="shrink-0 border-t border-white/10 p-3">
          {collapsed ? (
            <Link
              to={withWorkspaceMode('/app/profile', isDemoActive)}
              title={`${workspace.businessName} (${workspace.workspaceReferenceId})`}
              aria-label="Business Profile"
              className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-[#C6D65A] text-xs font-bold text-[#174B3A] shadow-sm transition-transform hover:scale-105"
            >
              {initials}
            </Link>
          ) : (
            <Link
              to={withWorkspaceMode('/app/profile', isDemoActive)}
              className="group block rounded-2xl border border-white/12 bg-white/8 p-3.5 transition-all hover:border-[#C6D65A]/45 hover:bg-white/12"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#C6D65A] text-xs font-bold text-[#174B3A] shadow-xs">
                  {initials}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-white group-hover:text-[#C6D65A]">
                    {workspace.businessName}
                  </p>
                  <p className="mt-0.5 truncate text-[11px] text-[#E9EFE8]/75">
                    <span className="font-[family-name:var(--font-mono)] font-medium text-[#C6D65A]">
                      {workspace.workspaceReferenceId}
                    </span>{' '}
                    · {workspace.locationLabel}
                  </p>
                </div>
              </div>
            </Link>
          )}
        </div>
      </aside>

      {/* Mobile Deep Root Forest Drawer Overlay */}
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
              className="fixed inset-0 bg-[#0E3024]/50 backdrop-blur-[4px]"
              onClick={onCloseMobile}
              aria-hidden="true"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={MOTION_TRANSITION_OVERLAY}
              className="rs-nav-rail relative z-10 flex h-full w-76 max-w-[85vw] flex-col border-r border-white/10 text-white shadow-2xl"
            >
              <div className="flex h-16 items-center justify-between border-b border-white/10 px-4">
                <Link
                  to={withWorkspaceMode('/app', isDemoActive)}
                  onClick={onCloseMobile}
                  className="min-w-0"
                  aria-label="Root Score Workspace Overview"
                >
                  <BrandWordmark tone="light" />
                </Link>
                <button
                  type="button"
                  onClick={onCloseMobile}
                  aria-label="Close navigation menu"
                  className="flex h-11 w-11 items-center justify-center rounded-xl text-[#E9EFE8]/85 hover:bg-white/10 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6D65A]"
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

              <div className="border-t border-white/10 p-3">
                <Link
                  to={withWorkspaceMode('/app/profile', isDemoActive)}
                  onClick={onCloseMobile}
                  className="flex items-center gap-3 rounded-2xl border border-white/12 bg-white/8 p-3.5"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#C6D65A] text-xs font-bold text-[#174B3A]">
                    {initials}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-semibold text-white">
                      {workspace.businessName}
                    </p>
                    <p className="mt-0.5 truncate text-[11px] text-[#E9EFE8]/75">
                      <span className="font-[family-name:var(--font-mono)] font-medium text-[#C6D65A]">
                        {workspace.workspaceReferenceId}
                      </span>{' '}
                      · {workspace.sectorLabel}
                    </p>
                  </div>
                </Link>
              </div>
            </motion.aside>
          </div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
