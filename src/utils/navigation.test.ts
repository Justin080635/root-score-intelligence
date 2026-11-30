import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getPageTitleContext,
  normalizePathname,
  parseCollapsedPreference,
  resolveActiveNavItem,
  withWorkspaceMode,
} from './navigation';
import type { NavSection } from '../types/foundation';

const TEST_SECTIONS: NavSection[] = [
  {
    id: 'workspace',
    label: 'Workspace',
    items: [
      {
        id: 'overview',
        label: 'Overview',
        path: '/app',
        section: 'workspace',
        icon: 'overview',
        shortDescription: 'Executive operational summary',
      },
      {
        id: 'operations',
        label: 'Operations',
        path: '/app/operations',
        section: 'workspace',
        icon: 'operations',
        shortDescription: 'Batch throughput and yield',
      },
    ],
  },
  {
    id: 'intelligence',
    label: 'Intelligence',
    items: [
      {
        id: 'investments',
        label: 'Investment Analysis',
        path: '/app/investments',
        section: 'intelligence',
        icon: 'investments',
        shortDescription: 'Project economics and repayment context',
      },
    ],
  },
];

test('normalizePathname strips trailing slashes except root', () => {
  assert.equal(normalizePathname('/'), '/');
  assert.equal(normalizePathname('/app/'), '/app');
  assert.equal(normalizePathname('/app/operations/'), '/app/operations');
  assert.equal(normalizePathname(''), '/');
});

test('resolveActiveNavItem matches exact and nested paths cleanly', () => {
  assert.equal(resolveActiveNavItem('/app', TEST_SECTIONS)?.id, 'overview');
  assert.equal(resolveActiveNavItem('/app/', TEST_SECTIONS)?.id, 'overview');
  assert.equal(
    resolveActiveNavItem('/app/operations', TEST_SECTIONS)?.id,
    'operations',
  );
  assert.equal(
    resolveActiveNavItem('/app/operations/', TEST_SECTIONS)?.id,
    'operations',
  );
  assert.equal(
    resolveActiveNavItem('/app/investments/scenario-1', TEST_SECTIONS)?.id,
    'investments',
  );
  assert.equal(resolveActiveNavItem('/app/unknown', TEST_SECTIONS), undefined);
});

test('getPageTitleContext resolves section label and page title', () => {
  const ctx = getPageTitleContext('/app/investments', TEST_SECTIONS);
  assert.deepEqual(ctx, {
    sectionLabel: 'Intelligence',
    pageTitle: 'Investment Analysis',
    shortDescription: 'Project economics and repayment context',
  });

  const missingCtx = getPageTitleContext('/app/does-not-exist', TEST_SECTIONS);
  assert.equal(missingCtx.pageTitle, 'Page Not Found');
});

test('parseCollapsedPreference only returns true for explicit "true"', () => {
  assert.equal(parseCollapsedPreference('true'), true);
  assert.equal(parseCollapsedPreference('false'), false);
  assert.equal(parseCollapsedPreference(null), false);
});

test('withWorkspaceMode preserves mode=demo on /app routes and leaves public routes untouched', () => {
  assert.equal(withWorkspaceMode('/app', false), '/app');
  assert.equal(withWorkspaceMode('/app', true), '/app?mode=demo');
  assert.equal(
    withWorkspaceMode('/app/operations?import=csv', true),
    '/app/operations?import=csv&mode=demo',
  );
  assert.equal(
    withWorkspaceMode('/app/inventory?mode=demo', true),
    '/app/inventory?mode=demo',
  );
  assert.equal(withWorkspaceMode('/', true), '/');
});
