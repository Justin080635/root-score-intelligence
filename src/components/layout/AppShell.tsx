import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Outlet, useLocation } from 'react-router-dom';
import { NAVIGATION_SECTIONS } from '../../data/navigation';
import { useBusinessProfile } from '../../services/businessProfileService';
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
  const urlDemo = new URLSearchParams(location.search).get('mode') === 'demo';
  const { snapshot } = useOperationalWorkspace(urlDemo);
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

  return (
    <div className="flex min-h-screen bg-[#F7F6F0] text-[#202B27]">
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
