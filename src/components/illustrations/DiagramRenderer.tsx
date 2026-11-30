import type { DiagramKind } from '../../types/foundation';
import { EnergyBalanceDiagram } from './EnergyBalanceDiagram';
import { InvestmentImpactDiagram } from './InvestmentImpactDiagram';
import { MaterialFlowDiagram } from './MaterialFlowDiagram';
import { SpoilagePathwayDiagram } from './SpoilagePathwayDiagram';

interface DiagramRendererProps {
  kind: DiagramKind;
}

export function DiagramRenderer({ kind }: DiagramRendererProps) {
  switch (kind) {
    case 'material_flow':
      return <MaterialFlowDiagram />;
    case 'spoilage_pathway':
      return <SpoilagePathwayDiagram />;
    case 'energy_balance':
      return <EnergyBalanceDiagram />;
    case 'investment_impact':
      return <InvestmentImpactDiagram />;
    default:
      return null;
  }
}
