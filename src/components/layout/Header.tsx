import { useEffect, useRef, useState } from 'react';
import {
  Building2,
  ChevronDown,
  ExternalLink,
  LogOut,
  Menu,
  Settings,
  Users,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { MOTION_DURATIONS, MOTION_EASE } from '../../theme/motion';
import type { UserProfileSummary, WorkspaceIdentity } from '../../types/foundation';
import { withWorkspaceMode } from '../../utils/navigation';

interface HeaderProps {
  sectionLabel: string;
  pageTitle: string;
  workspace: WorkspaceIdentity;
  user: UserProfileSummary;
  onOpenMobileNav: () => void;
  isDemoActive?: boolean;
}

export function Header({
  sectionLabel,
  pageTitle,
  workspace,
  user,
  onOpenMobileNav,
  isDemoActive = false,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sessionNotice, setSessionNotice] = useState<string | null>(null);
  const menuContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    function handleClickOutside(event: MouseEvent) {
      if (
        menuContainerRef.current &&
        !menuContainerRef.current.contains(event.target as Node)
      ) {
        setMenuOpen(false);
      }
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [menuOpen]);

  const handlePreviewSignOut = () => {
    setSessionNotice('Authentication integration is pending backend setup.');
    setTimeout(() => setSessionNotice(null), 4000);
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[#DDE3DD] bg-white/80 backdrop-blur-md">
      <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:h-[72px] lg:px-8">
        {/* Left: Mobile Trigger + Page Title & Section Context */}
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileNav}
            aria-label="Open navigation menu"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#DDE3DD] bg-white text-[#202B27] transition-colors hover:bg-[#E9EFE8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B3A] lg:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>

          <div className="flex min-w-0 items-center gap-2 text-sm">
            <span className="hidden whitespace-nowrap text-[#65736C] sm:inline">
              {sectionLabel}
            </span>
            <span
              className="hidden text-[#DDE3DD] sm:inline"
              aria-hidden="true"
            >
              /
            </span>
            <span className="truncate text-base font-semibold tracking-tight text-[#202B27]">
              {pageTitle}
            </span>
          </div>
        </div>

        {/* Right: Business Identity Area + Profile & Account Menu */}
        <div className="flex shrink-0 items-center gap-4">
          <div className="hidden items-center gap-2 border-r border-[#DDE3DD] pr-4 text-right md:flex">
            <div>
              <p className="max-w-[300px] truncate text-xs font-semibold text-[#202B27]">
                {workspace.businessName}
              </p>
              <p className="max-w-[300px] truncate text-[11px] text-[#65736C]">
                <span className="font-[family-name:var(--font-mono)] text-[#347C65]">
                  {workspace.workspaceReferenceId}
                </span>{' '}
                · {workspace.sectorLabel}
              </p>
            </div>
          </div>

          <div className="relative" ref={menuContainerRef}>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-haspopup="menu"
              aria-label="Account and profile menu"
              className="flex h-10 items-center gap-2.5 rounded-xl border border-[#DDE3DD] bg-white/90 px-2.5 text-left transition-colors duration-150 hover:border-[#347C65]/50 hover:bg-[#E9EFE8]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B3A]"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#174B3A] text-xs font-semibold text-white">
                {user.initials}
              </span>
              <span className="hidden max-w-[140px] truncate whitespace-nowrap text-sm font-medium text-[#202B27] sm:block">
                {user.fullName}
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-[#65736C] transition-transform duration-150 ${
                  menuOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <AnimatePresence>
              {menuOpen ? (
                <motion.div
                  initial={{ opacity: 0, y: 6, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 4, scale: 0.98 }}
                  transition={{ duration: MOTION_DURATIONS.micro, ease: MOTION_EASE }}
                  role="menu"
                  aria-label="Profile and workspace actions"
                  className="rs-surface-glass absolute right-0 mt-2 w-64 origin-top-right rounded-2xl border py-1.5"
                >
                  <div className="border-b border-[#DDE3DD]/80 px-4 py-3">
                    <p className="truncate text-sm font-semibold text-[#202B27]">
                      {user.fullName}
                    </p>
                    <p className="truncate text-xs text-[#65736C]">
                      {user.roleTitle}
                    </p>
                    <p className="mt-1 truncate font-[family-name:var(--font-mono)] text-[11px] text-[#65736C]">
                      {user.email}
                    </p>
                  </div>

                  <div className="border-b border-[#DDE3DD]/80 bg-[#E9EFE8]/45 px-4 py-2.5">
                    <p className="text-[11px] font-medium text-[#65736C]">
                      Active workspace ·{' '}
                      <span className="font-[family-name:var(--font-mono)] text-[#174B3A]">
                        {workspace.workspaceReferenceId}
                      </span>
                    </p>
                    <p className="mt-0.5 truncate text-xs font-semibold text-[#202B27]">
                      {workspace.businessName}
                    </p>
                  </div>

                  <div className="py-1">
                    <Link
                      to={withWorkspaceMode('/app/profile', isDemoActive)}
                      role="menuitem"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-sm text-[#202B27] hover:bg-[#E9EFE8]/60 hover:text-[#174B3A]"
                    >
                      <Building2
                        className="h-4 w-4 text-[#65736C]"
                        aria-hidden="true"
                      />
                      <span>Business Profile</span>
                    </Link>
                    <Link
                      to={withWorkspaceMode('/app/team', isDemoActive)}
                      role="menuitem"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-sm text-[#202B27] hover:bg-[#E9EFE8]/60 hover:text-[#174B3A]"
                    >
                      <Users
                        className="h-4 w-4 text-[#65736C]"
                        aria-hidden="true"
                      />
                      <span>Team &amp; Access</span>
                    </Link>
                    <Link
                      to={withWorkspaceMode('/app/settings', isDemoActive)}
                      role="menuitem"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-sm text-[#202B27] hover:bg-[#E9EFE8]/60 hover:text-[#174B3A]"
                    >
                      <Settings
                        className="h-4 w-4 text-[#65736C]"
                        aria-hidden="true"
                      />
                      <span>Workspace Settings</span>
                    </Link>
                  </div>

                  <div className="border-t border-[#DDE3DD]/80 py-1">
                    <Link
                      to="/"
                      role="menuitem"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-sm text-[#202B27] hover:bg-[#E9EFE8]/60 hover:text-[#174B3A]"
                    >
                      <ExternalLink
                        className="h-4 w-4 text-[#65736C]"
                        aria-hidden="true"
                      />
                      <span>Public Landing Page</span>
                    </Link>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={handlePreviewSignOut}
                      className="flex w-full items-center gap-2.5 px-4 py-2 text-left text-sm text-[#65736C] hover:bg-[#E9EFE8]/60 hover:text-[#174B3A]"
                    >
                      <LogOut className="h-4 w-4" aria-hidden="true" />
                      <span>Switch Workspace / Sign Out</span>
                    </button>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {sessionNotice ? (
        <div
          role="status"
          aria-live="polite"
          className="border-t border-[#DDE3DD] bg-[#E9EFE8] px-4 py-2 text-xs font-medium text-[#174B3A] sm:px-6 lg:px-8"
        >
          {sessionNotice}
        </div>
      ) : null}
    </header>
  );
}
