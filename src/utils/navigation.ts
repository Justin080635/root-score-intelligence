import type { NavItem, NavSection } from '../types/foundation';

/**
 * Resolves the active navigation item matching the current router pathname.
 * Falls back to exact matches first, then longest prefix match (excluding root '/').
 */
export function resolveActiveNavItem(
  pathname: string,
  sections: NavSection[],
): NavItem | undefined {
  const normalizedPath = normalizePathname(pathname);
  const allItems = sections.flatMap((section) => section.items);

  const exactMatch = allItems.find(
    (item) => normalizePathname(item.path) === normalizedPath,
  );
  if (exactMatch) {
    return exactMatch;
  }

  const prefixMatches = allItems
    .filter((item) => {
      const itemPath = normalizePathname(item.path);
      return (
        itemPath !== '/' &&
        itemPath !== '/app' &&
        normalizedPath.startsWith(`${itemPath}/`)
      );
    })
    .sort((a, b) => b.path.length - a.path.length);

  return prefixMatches[0];
}

export function normalizePathname(pathname: string): string {
  if (!pathname || pathname === '/') {
    return '/';
  }
  return pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
}

export function getPageTitleContext(
  pathname: string,
  sections: NavSection[],
): { sectionLabel: string; pageTitle: string; shortDescription: string } {
  const activeItem = resolveActiveNavItem(pathname, sections);

  if (!activeItem) {
    return {
      sectionLabel: 'Workspace',
      pageTitle: 'Page Not Found',
      shortDescription: 'The requested workspace route could not be resolved.',
    };
  }

  const parentSection = sections.find((s) => s.id === activeItem.section);

  return {
    sectionLabel: parentSection ? parentSection.label : 'Workspace',
    pageTitle: activeItem.label,
    shortDescription: activeItem.shortDescription,
  };
}

export function parseCollapsedPreference(rawValue: string | null): boolean {
  return rawValue === 'true';
}

/**
 * Preserves `?mode=demo` on internal `/app` links when the user is exploring the
 * Sample SME Demo so navigation between Overview, Operations, Inventory, Energy,
 * and Intelligence pages stays synchronized.
 */
export function withWorkspaceMode(path: string, isDemoActive: boolean): string {
  if (!isDemoActive || !path.startsWith('/app')) {
    return path;
  }
  const [pathname, query = ''] = path.split('?');
  const params = new URLSearchParams(query);
  if (params.get('mode') === 'demo') {
    return path;
  }
  params.set('mode', 'demo');
  const qs = params.toString();
  return qs ? `${pathname}?${qs}` : pathname;
}
