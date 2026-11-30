import { Shield, UserCheck, Users } from 'lucide-react';
import { AlertBanner } from '../components/ui/AlertBanner';
import { Card, CardContent, CardHeader } from '../components/ui/Card';
import { DataTable, type DataTableColumn } from '../components/ui/DataTable';
import { PageHeader } from '../components/ui/PageHeader';
import {
  DEFAULT_USER_PROFILE,
  DEFAULT_WORKSPACE_IDENTITY,
} from '../data/workspacePreview';
import { useBusinessProfile } from '../services/businessProfileService';

interface DirectoryPreviewMember {
  id: string;
  fullName: string;
  role: string;
  scope: string;
  statusLabel: string;
}

const ROLE_DEFINITIONS = [
  {
    id: 'owner_finance',
    title: 'Business Owner / Finance Lead',
    icon: Shield,
    permissions:
      'Full workspace governance, business profile editing, period close confirmation, investment scenario review, and external report sharing.',
  },
  {
    id: 'operations_supervisor',
    title: 'Operations & Plant Supervisor',
    icon: UserCheck,
    permissions:
      'Log daily production batches, warehouse inventory counts, stock movements, spoilage write-offs, and generator/utility bills.',
  },
  {
    id: 'external_reviewer',
    title: 'External Advisor / Financier (Read-Only)',
    icon: Users,
    permissions:
      'Inspect approved performance summaries, evidence registers, and investment appraisal assumptions without modifying operational logs.',
  },
] as const;

export function TeamPage() {
  const { syncedWorkspaceIdentity } = useBusinessProfile();

  const directoryRows: DirectoryPreviewMember[] = [
    {
      id: 'usr-primary',
      fullName: DEFAULT_USER_PROFILE.fullName,
      role: DEFAULT_USER_PROFILE.roleTitle,
      scope: 'All workspace modules · Primary account',
      statusLabel: 'Active preview user',
    },
    {
      id: 'usr-plant-example',
      fullName: 'Plant Shift Supervisor (Role Slot)',
      role: 'Operations & Plant Supervisor',
      scope: 'Operations, Inventory & Spoilage, Energy',
      statusLabel: 'Pending invite service',
    },
    {
      id: 'usr-advisor-example',
      fullName: 'External Reviewer (Role Slot)',
      role: 'External Advisor / Financier Read-Only',
      scope: 'Reports & Upgrade Appraisals (Read-only)',
      statusLabel: 'Pending invite service',
    },
  ];

  const columns: DataTableColumn<DirectoryPreviewMember>[] = [
    {
      key: 'name',
      header: 'Member / Slot',
      render: (row) => (
        <div>
          <p className="font-medium text-[#202B27]">{row.fullName}</p>
          <p className="text-xs text-[#4A5851]">{row.role}</p>
        </div>
      ),
    },
    {
      key: 'scope',
      header: 'Module Access Scope',
      render: (row) => <span className="text-xs text-[#202B27]">{row.scope}</span>,
    },
    {
      key: 'status',
      header: 'Account Status',
      render: (row) => (
        <span className="text-xs font-semibold text-[#174B3A]">{row.statusLabel}</span>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        kicker={`${syncedWorkspaceIdentity.businessName} · ${DEFAULT_WORKSPACE_IDENTITY.workspaceReferenceId}`}
        title="Team & Access"
        description="Define clear operational responsibilities across plant supervisors, finance leads, and read-only external reviewers."
        metaItems={[
          'Role architecture defined',
          'Authentication & user invitations pending backend setup',
        ]}
      />

      <AlertBanner tone="caution" title="Authentication & invite workflow pending backend setup">
        This view shows the planned workspace role structure and current preview user. Adding live collaborators, passwordless invites, and audit-logged sign-in requires approved backend authentication endpoints.
      </AlertBanner>

      {/* Role Architecture */}
      <section aria-label="Workspace role definitions">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {ROLE_DEFINITIONS.map((role) => {
            const Icon = role.icon;
            return (
              <Card key={role.id}>
                <CardContent className="space-y-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E9EFE8] text-[#174B3A]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="text-sm font-semibold text-[#174B3A]">{role.title}</h2>
                  <p className="text-xs leading-relaxed text-[#4A5851]">
                    {role.permissions}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Surface A Preview Directory */}
      <Card radius="feature">
        <CardHeader
          title="Workspace Directory Preview"
          description="Current active session owner alongside illustrative collaborator slots."
        />
        <DataTable
          caption="Workspace team role preview"
          columns={columns}
          rows={directoryRows}
          getRowKey={(row) => row.id}
          emptyMessage="No workspace members listed"
          mobileCardRender={(row) => (
            <div className="space-y-1.5">
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-semibold text-[#202B27]">{row.fullName}</p>
                <span className="shrink-0 text-xs font-semibold text-[#174B3A]">
                  {row.statusLabel}
                </span>
              </div>
              <p className="text-xs text-[#4A5851]">{row.role}</p>
              <p className="text-xs text-[#202B27]">{row.scope}</p>
            </div>
          )}
        />
      </Card>
    </div>
  );
}
