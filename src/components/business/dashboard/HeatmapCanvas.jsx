import { useState } from 'react';
import HeatmapNode from './HeatmapNode';
import { MOCK_HEATMAP_DATA } from '../../../data/heatmap';

const HeatmapCanvas = () => {
  const [hoveredNode, setHoveredNode] = useState(null);

  return (
    <div className="bg-[#050505] border border-white/5 rounded-[40px] p-10 h-[500px] relative overflow-hidden mb-12 shadow-2xl flex items-center justify-center">
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />
      <div className="relative w-full max-w-4xl h-full mx-auto">
        {MOCK_HEATMAP_DATA.map(node => (
          <HeatmapNode
            key={node.id}
            node={node}
            isHovered={hoveredNode === node.id}
            onMouseEnter={() => setHoveredNode(node.id)}
            onMouseLeave={() => setHoveredNode(null)}
          />
        ))}
      </div>
    </div>
  );
};

export default HeatmapCanvas;
