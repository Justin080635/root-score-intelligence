import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Outlet, useLocation, useSearchParams } from 'react-router-dom';
import { NAVIGATION_SECTIONS } from '../../data/navigation';
import { useBusinessProfile } from '../../services/businessProfileService';
import type { OperationalWorkspaceMode } from '../../services/operationalContracts';
import { useOperationalWorkspace } from '../../services/operationalMockService';
import { workspaceService } from '../../services/workspaceService';
import { MOTION_TRANSITION_PAGE } from '../../theme/motion';
import {
  getPageTitleContext,
  parseCollapsedPreference,
} from '../../utils/navigation';
import { Header } from './Header';
import { Sidebar } from './Sidebar';

const SIDEBAR_STORAGE_KEY = 'rootscore.sidebar.collapsed';

export function AppShell() {
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();
  const urlDemo = searchParams.get('mode') === 'demo';
  const { snapshot, service } = useOperationalWorkspace(urlDemo);
  const isDemoActive = urlDemo || snapshot.mode === 'demo';

  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(() => {
    try {
      return parseCollapsedPreference(
        window.localStorage.getItem(SIDEBAR_STORAGE_KEY),
      );
    } catch {
      return false;
    }
  });
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const foundation = workspaceService.getOverviewFoundation();
  const { syncedWorkspaceIdentity } = useBusinessProfile();
  const activeWorkspace = {
    ...foundation.workspace,
    ...syncedWorkspaceIdentity,
  };
  const pageContext = getPageTitleContext(
    location.pathname,
    NAVIGATION_SECTIONS,
  );

  useEffect(() => {
    setMobileNavOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileNavOpen) {
      return;
    }

    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMobileNavOpen(false);
      }
    }

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [mobileNavOpen]);

  const handleToggleCollapse = () => {
    setSidebarCollapsed((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(SIDEBAR_STORAGE_KEY, String(next));
      } catch {
        // Ignore storage errors in restricted environments
      }
      return next;
    });
  };

  const handleChangeMode = (nextMode: OperationalWorkspaceMode) => {
    service.setMode(nextMode);
    const nextParams = new URLSearchParams(searchParams);
    if (nextMode === 'demo') {
      nextParams.set('mode', 'demo');
    } else {
      nextParams.delete('mode');
    }
    setSearchParams(nextParams, { replace: true });
  };

  return (
    <div className="rs-app-canvas flex min-h-screen text-[#202B27]">
      <Sidebar
        sections={NAVIGATION_SECTIONS}
        workspace={activeWorkspace}
        collapsed={sidebarCollapsed}
        onToggleCollapse={handleToggleCollapse}
        mobileOpen={mobileNavOpen}
        onCloseMobile={() => setMobileNavOpen(false)}
        isDemoActive={isDemoActive}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          sectionLabel={pageContext.sectionLabel}
          pageTitle={pageContext.pageTitle}
          workspace={activeWorkspace}
          user={foundation.user}
          onOpenMobileNav={() => setMobileNavOpen(true)}
          isDemoActive={isDemoActive}
          onChangeMode={handleChangeMode}
        />

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={MOTION_TRANSITION_PAGE}
            className="mx-auto w-full max-w-[1440px]"
          >
            <Outlet />
          </motion.div>
        </main>
      </div>
    </div>
  );
}
