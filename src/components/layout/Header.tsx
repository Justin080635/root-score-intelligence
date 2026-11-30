import { useEffect, useRef, useState } from 'react';
import {
  Building2,
  ChevronDown,
  ChevronRight,
  ExternalLink,
  LogOut,
  Menu,
  Settings,
  Users,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { Link } from 'react-router-dom';
import type { OperationalWorkspaceMode } from '../../services/operationalContracts';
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
  onChangeMode?: (mode: OperationalWorkspaceMode) => void;
}

const SECTION_ROOT_PATHS: Record<string, string> = {
  Workspace: '/app',
  Intelligence: '/app/performance',
  Management: '/app/profile',
};

export function Header({
  sectionLabel,
  pageTitle,
  workspace,
  user,
  onOpenMobileNav,
  isDemoActive = false,
  onChangeMode,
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

  const sectionRootPath = SECTION_ROOT_PATHS[sectionLabel] ?? '/app';

  return (
    <header className="sticky top-0 z-30 border-b border-[#174B3A]/10 bg-white/75 backdrop-blur-xl shadow-[0_1px_0_rgba(255,255,255,0.65)]">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-3 px-4 sm:h-16 sm:px-6 lg:h-[68px] lg:px-8">
        {/* Left: Mobile Trigger + Clean Breadcrumb Context */}
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileNav}
            aria-label="Open navigation menu"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#DDE3DD] bg-white/90 text-[#202B27] transition-colors hover:bg-[#E9EFE8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B3A] lg:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>

          <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-2 text-sm">
            <Link
              to={withWorkspaceMode(sectionRootPath, isDemoActive)}
              className="hidden rounded-lg px-2 py-1 text-xs font-medium whitespace-nowrap text-[#4A5851] transition-colors hover:bg-[#E9EFE8] hover:text-[#174B3A] sm:inline"
            >
              {sectionLabel}
            </Link>
            <ChevronRight
              className="hidden h-3.5 w-3.5 shrink-0 text-[#B9CDC4] sm:inline"
              aria-hidden="true"
            />
            <span className="truncate text-[15px] font-semibold tracking-tight text-[#174B3A] sm:text-base">
              {pageTitle}
            </span>
          </nav>
        </div>

        {/* Right: Segmented Workspace Mode Switch + Account Menu */}
        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          {isDemoActive ? (
            <span className="inline-flex items-center rounded-md border border-[#E9D3A3] bg-[#FDF7EA] px-2 py-0.5 text-[11px] font-semibold text-[#6E4B0A] sm:hidden">
              Sample Demo
            </span>
          ) : null}
          {onChangeMode ? (
            <div
              className="hidden items-center rounded-xl border border-[#174B3A]/12 bg-[#E9EFE8]/75 p-1 sm:inline-flex"
              role="group"
              aria-label="Global workspace data mode"
            >
              <button
                type="button"
                aria-pressed={!isDemoActive}
                onClick={() => onChangeMode('clean')}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all whitespace-nowrap ${
                  !isDemoActive
                    ? 'bg-[#174B3A] text-white shadow-xs'
                    : 'text-[#4A5851] hover:text-[#174B3A]'
                }`}
              >
                Clean
              </button>
              <button
                type="button"
                aria-pressed={isDemoActive}
                onClick={() => onChangeMode('demo')}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all whitespace-nowrap ${
                  isDemoActive
                    ? 'bg-[#174B3A] text-white shadow-xs'
                    : 'text-[#4A5851] hover:text-[#174B3A]'
                }`}
              >
                Sample Demo
              </button>
            </div>
          ) : null}

          <div className="hidden h-6 w-px bg-[#174B3A]/12 md:block" aria-hidden="true" />

          <div className="relative" ref={menuContainerRef}>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-haspopup="menu"
              aria-label="Account and workspace menu"
              className="flex min-h-[42px] items-center gap-2.5 rounded-xl border border-[#174B3A]/12 bg-white/90 px-2.5 text-left shadow-[0_2px_6px_rgba(23,75,58,0.04)] transition-all duration-150 hover:border-[#347C65]/50 hover:bg-[#E9EFE8]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B3A]"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#174B3A] text-xs font-bold text-[#C6D65A]">
                {user.initials}
              </span>
              <span className="hidden max-w-[150px] truncate whitespace-nowrap text-sm font-medium text-[#202B27] sm:block">
                {user.fullName}
              </span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-[#4A5851] transition-transform duration-150 ${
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
                  className="rs-surface-glass absolute right-0 mt-2 w-72 origin-top-right rounded-2xl border py-1.5"
                >
                  <div className="border-b border-[#DDE3DD]/80 px-4 py-3">
                    <p className="truncate text-sm font-semibold text-[#174B3A]">
                      {user.fullName}
                    </p>
                    <p className="truncate text-xs text-[#4A5851]">
                      {user.roleTitle}
                    </p>
                    <p className="mt-1 truncate font-[family-name:var(--font-mono)] text-xs text-[#4A5851]">
                      {user.email}
                    </p>
                  </div>

                  <div className="border-b border-[#DDE3DD]/80 bg-[#E9EFE8]/60 px-4 py-2.5">
                    <p className="text-xs font-medium text-[#4A5851]">
                      Workspace ·{' '}
                      <span className="font-[family-name:var(--font-mono)] font-semibold text-[#174B3A]">
                        {workspace.workspaceReferenceId}
                      </span>
                    </p>
                    <p className="mt-0.5 truncate text-xs font-semibold text-[#202B27]">
                      {workspace.businessName}
                    </p>
                    <p className="truncate text-xs text-[#4A5851]">
                      {workspace.sectorLabel}
                    </p>
                  </div>

                  {onChangeMode ? (
                    <div className="border-b border-[#DDE3DD]/80 px-4 py-2.5 sm:hidden">
                      <p className="mb-1.5 text-xs font-medium text-[#4A5851]">
                        Workspace data mode
                      </p>
                      <div className="grid grid-cols-2 gap-1.5 rounded-lg border border-[#DDE3DD] bg-[#F7F6F0] p-1">
                        <button
                          type="button"
                          onClick={() => {
                            onChangeMode('clean');
                            setMenuOpen(false);
                          }}
                          className={`rounded-md py-1.5 text-xs font-semibold ${
                            !isDemoActive
                              ? 'bg-[#174B3A] text-white'
                              : 'text-[#4A5851]'
                          }`}
                        >
                          Clean
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            onChangeMode('demo');
                            setMenuOpen(false);
                          }}
                          className={`rounded-md py-1.5 text-xs font-semibold ${
                            isDemoActive
                              ? 'bg-[#174B3A] text-white'
                              : 'text-[#4A5851]'
                          }`}
                        >
                          Sample Demo
                        </button>
                      </div>
                    </div>
                  ) : null}

                  <div className="py-1">
                    <Link
                      to={withWorkspaceMode('/app/profile', isDemoActive)}
                      role="menuitem"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-[#202B27] hover:bg-[#E9EFE8]/60 hover:text-[#174B3A]"
                    >
                      <Building2
                        className="h-4 w-4 text-[#4A5851]"
                        aria-hidden="true"
                      />
                      <span>Business Profile</span>
                    </Link>
                    <Link
                      to={withWorkspaceMode('/app/team', isDemoActive)}
                      role="menuitem"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-[#202B27] hover:bg-[#E9EFE8]/60 hover:text-[#174B3A]"
                    >
                      <Users
                        className="h-4 w-4 text-[#4A5851]"
                        aria-hidden="true"
                      />
                      <span>Team &amp; Access</span>
                    </Link>
                    <Link
                      to={withWorkspaceMode('/app/settings', isDemoActive)}
                      role="menuitem"
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-[#202B27] hover:bg-[#E9EFE8]/60 hover:text-[#174B3A]"
                    >
                      <Settings
                        className="h-4 w-4 text-[#4A5851]"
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
                      className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-[#202B27] hover:bg-[#E9EFE8]/60 hover:text-[#174B3A]"
                    >
                      <ExternalLink
                        className="h-4 w-4 text-[#4A5851]"
                        aria-hidden="true"
                      />
                      <span>Public Landing Page</span>
                    </Link>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={handlePreviewSignOut}
                      className="flex w-full items-center gap-2.5 px-4 py-2.5 text-left text-sm text-[#4A5851] hover:bg-[#E9EFE8]/60 hover:text-[#174B3A]"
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
