import { motion } from 'motion/react';
import { NavLink, useLocation } from 'react-router-dom';
import { useOperationalWorkspace } from '../../services/operationalMockService';
import { MOTION_TRANSITION_CARD } from '../../theme/motion';
import type { NavSection } from '../../types/foundation';
import { withWorkspaceMode } from '../../utils/navigation';
import { NavIcon } from './NavIcon';

interface NavigationProps {
  sections: NavSection[];
  collapsed?: boolean;
  onNavigate?: () => void;
}

export function Navigation({
  sections,
  collapsed = false,
  onNavigate,
}: NavigationProps) {
  const location = useLocation();
  const urlDemo = new URLSearchParams(location.search).get('mode') === 'demo';
  const { snapshot } = useOperationalWorkspace(urlDemo);
  const isDemoActive = urlDemo || snapshot.mode === 'demo';

  return (
    <nav aria-label="Primary workspace navigation" className="space-y-6">
      {sections.map((section, sectionIndex) => (
        <div key={section.id}>
          {!collapsed ? (
            <h2 className="mb-2 px-3 text-[11px] font-semibold tracking-wide text-[#E9EFE8]/60">
              {section.label}
            </h2>
          ) : sectionIndex > 0 ? (
            <div
              className="mx-3 mb-3 border-t border-white/10"
              aria-hidden="true"
            />
          ) : null}

          <ul className="space-y-1">
            {section.items.map((item) => (
              <li key={item.id}>
                <NavLink
                  to={withWorkspaceMode(item.path, isDemoActive)}
                  end={item.path === '/' || item.path === '/app'}
                  onClick={onNavigate}
                  title={collapsed ? item.label : undefined}
                  aria-label={collapsed ? item.label : undefined}
                  className={({ isActive }) =>
                    [
                      'group relative flex items-center rounded-xl text-sm font-medium transition-colors duration-[170ms] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C6D65A]',
                      collapsed
                        ? 'mx-auto h-11 w-11 justify-center px-0'
                        : 'min-h-[42px] gap-3 px-3.5 py-2',
                      isActive
                        ? 'font-semibold text-[#174B3A]'
                        : 'text-[#E9EFE8]/88 hover:bg-white/10 hover:text-white',
                    ].join(' ')
                  }
                >
                  {({ isActive }) => (
                    <>
                      {isActive ? (
                        <motion.span
                          layoutId="sidebar-nav-active-pill"
                          transition={MOTION_TRANSITION_CARD}
                          className="absolute inset-0 rounded-xl bg-[#F7F6F0] shadow-[0_6px_18px_-4px_rgba(0,0,0,0.28)]"
                          aria-hidden="true"
                        />
                      ) : null}
                      <NavIcon
                        icon={item.icon}
                        className={`relative z-10 h-[18px] w-[18px] shrink-0 transition-transform duration-[170ms] group-hover:scale-[1.04] ${
                          isActive
                            ? 'text-[#174B3A]'
                            : 'text-[#C6D65A]/85 group-hover:text-[#C6D65A]'
                        }`}
                      />
                      {!collapsed ? (
                        <span className="relative z-10 flex-1 truncate whitespace-nowrap">
                          {item.label}
                        </span>
                      ) : null}
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}
