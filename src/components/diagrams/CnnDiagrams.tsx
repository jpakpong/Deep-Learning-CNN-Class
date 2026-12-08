import React from 'react';
import { DiagramId } from '../../data/curriculum/types';
import { renderDiagramPart1 } from './CnnDiagramsPart1';
import { renderDiagramPart2 } from './CnnDiagramsPart2';
import { MlpExplosionDiagram } from './MlpExplosionDiagram';
import { RichMathText } from '../math/MathFormula';

interface CnnDiagramProps {
  id: DiagramId;
  caption?: string;
}

export const CnnDiagram: React.FC<CnnDiagramProps> = ({ id, caption }) => {
  const diagramNode =
    id === 'mlp-parameter-explosion'
      ? <MlpExplosionDiagram />
      : renderDiagramPart1(id) || renderDiagramPart2(id);

  return (
    <div className="flex flex-col h-full w-full bg-white px-4 pt-2 pb-2.5 overflow-hidden">
      <div className="flex-1 flex items-center justify-center min-h-0 w-full">
        {diagramNode}
      </div>
      {caption && (
        <div className="mt-1 pt-1.5 border-t border-slate-100 text-[15px] text-slate-600 text-left shrink-0">
          <RichMathText text={caption} />
        </div>
      )}
    </div>
  );
};
