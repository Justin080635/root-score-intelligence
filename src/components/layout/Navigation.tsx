import { NavLink, useLocation } from 'react-router-dom';
import { useOperationalWorkspace } from '../../services/operationalMockService';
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
            <h2 className="mb-2 px-3 text-[11px] font-semibold tracking-wider text-[#65736C] uppercase">
              {section.label}
            </h2>
          ) : sectionIndex > 0 ? (
            <div
              className="mx-3 mb-3 border-t border-[#DDE3DD]"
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
                      'group flex items-center rounded-xl text-sm font-medium transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#174B3A]',
                      collapsed
                        ? 'mx-auto h-10 w-10 justify-center px-0'
                        : 'gap-3 px-3 py-2.5',
                      isActive
                        ? 'bg-[#174B3A] text-white shadow-[0_4px_12px_rgba(23,75,58,0.16)]'
                        : 'text-[#202B27] hover:bg-[#E9EFE8] hover:text-[#174B3A]',
                    ].join(' ')
                  }
                >
                  {({ isActive }) => (
                    <>
                      <NavIcon
                        icon={item.icon}
                        className={`h-[18px] w-[18px] shrink-0 ${
                          isActive
                            ? 'text-[#C6D65A]'
                            : 'text-[#65736C] group-hover:text-[#174B3A]'
                        }`}
                      />
                      {!collapsed ? (
                        <span className="truncate whitespace-nowrap">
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
