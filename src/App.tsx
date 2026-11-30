/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from 'motion/react';
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { AppShell } from './components/layout/AppShell';
import { PublicNavbar } from './components/landing/PublicNavbar';
import { EnergyPage } from './pages/EnergyPage';
import { InventoryPage } from './pages/InventoryPage';
import { InvestmentsPage } from './pages/InvestmentsPage';
import { LandingPage } from './pages/LandingPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { OperationsPage } from './pages/OperationsPage';
import { OverviewPage } from './pages/OverviewPage';
import { PerformancePage } from './pages/PerformancePage';
import { ProfilePage } from './pages/ProfilePage';
import { ReportsPage } from './pages/ReportsPage';
import { SettingsPage } from './pages/SettingsPage';
import { TeamPage } from './pages/TeamPage';

function PublicNotFoundPage() {
  return (
    <div className="min-h-screen bg-[#F7F6F0] text-[#202B27]">
      <PublicNavbar />
      <main className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
        <p className="text-xs font-semibold tracking-wide text-[#347C65]">
          Page not found
        </p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-[#202B27]">
          This page is not available
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#65736C]">
          Return to the Root Score Intelligence overview page or enter the
          interactive SME workspace.
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            to="/"
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#DDE3DD] bg-white px-5 py-2.5 text-sm font-semibold text-[#174B3A] hover:border-[#347C65] hover:bg-[#E9EFE8]"
          >
            Back to Home
          </Link>
          <Link
            to="/app"
            className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#174B3A] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#347C65]"
          >
            Explore the platform
          </Link>
        </div>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />

          <Route path="/app" element={<AppShell />}>
            <Route index element={<OverviewPage />} />
            <Route path="operations" element={<OperationsPage />} />
            <Route path="inventory" element={<InventoryPage />} />
            <Route path="energy" element={<EnergyPage />} />
            <Route path="performance" element={<PerformancePage />} />
            <Route path="investments" element={<InvestmentsPage />} />
            <Route path="reports" element={<ReportsPage />} />
            <Route path="profile" element={<ProfilePage />} />
            <Route path="team" element={<TeamPage />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>

          <Route path="*" element={<PublicNotFoundPage />} />
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}
