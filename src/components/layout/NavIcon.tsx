import {
  Activity,
  BarChart3,
  Building2,
  Factory,
  FileText,
  Landmark,
  LayoutDashboard,
  Package,
  Settings,
  Users,
  Zap,
} from 'lucide-react';
import type { NavIconKey } from '../../types/foundation';

interface NavIconProps {
  icon: NavIconKey;
  className?: string;
}

export function NavIcon({ icon, className = 'h-[18px] w-[18px]' }: NavIconProps) {
  switch (icon) {
    case 'overview':
      return <LayoutDashboard className={className} aria-hidden="true" />;
    case 'operations':
      return <Factory className={className} aria-hidden="true" />;
    case 'inventory':
      return <Package className={className} aria-hidden="true" />;
    case 'energy':
      return <Zap className={className} aria-hidden="true" />;
    case 'performance':
      return <Activity className={className} aria-hidden="true" />;
    case 'investments':
      return <Landmark className={className} aria-hidden="true" />;
    case 'reports':
      return <FileText className={className} aria-hidden="true" />;
    case 'profile':
      return <Building2 className={className} aria-hidden="true" />;
    case 'team':
      return <Users className={className} aria-hidden="true" />;
    case 'settings':
      return <Settings className={className} aria-hidden="true" />;
    default:
      return <BarChart3 className={className} aria-hidden="true" />;
  }
}
