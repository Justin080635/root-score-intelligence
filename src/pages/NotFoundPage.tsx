import { Compass } from 'lucide-react';
import { EmptyState } from '../components/ui/EmptyState';
import { PageHeader } from '../components/ui/PageHeader';

export function NotFoundPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        kicker="Navigation"
        title="Page Not Found"
        description="The requested route does not match an active Root Score Intelligence module."
      />
      <EmptyState
        icon={Compass}
        title="Route not available in this workspace"
        description="Return to the Overview dashboard or choose a module from the workspace sidebar."
        actionLabel="Return to Overview"
        actionTo="/app"
      />
    </div>
  );
}
