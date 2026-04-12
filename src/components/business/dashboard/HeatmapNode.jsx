import SafeIcon from '../../shared/SafeIcon';

const HeatmapNode = ({ node, isHovered, onMouseEnter, onMouseLeave }) => {
  const colorMap = { volatile: 'fuchsia-500', growth: 'lime-400', stable: 'cyan-400' };
  const bgMap    = { volatile: 'bg-fuchsia-500', growth: 'bg-lime-400', stable: 'bg-cyan-400' };
  const colorClass = colorMap[node.status];
  const bgGlow     = bgMap[node.status];

  return (
    <div
      className="absolute"
      style={{ left: `${node.x}%`, top: `${node.y}%`, transform: 'translate(-50%, -50%)' }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div className="relative cursor-pointer group/node z-20">
        <div className={`absolute -inset-4 ${bgGlow} opacity-0 group-hover/node:opacity-20 blur-xl transition-opacity duration-500 rounded-full`} />
        <div className={`w-4 h-4 rounded-full bg-${colorClass} shadow-[0_0_15px_currentColor] border-2 border-black relative z-10 transition-transform duration-300 group-hover/node:scale-150`} />
      </div>

      <div className={`absolute top-6 left-6 w-64 bg-zinc-950/90 backdrop-blur-3xl border border-white/10 rounded-2xl p-5 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.8)] z-50 transition-all duration-500 origin-top-left ${isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'}`}>
        <div className="flex justify-between items-start mb-4">
          <div>
            <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-1">{node.id} Market</div>
            <div className="text-xl font-medium text-white tracking-tight">{node.name}</div>
          </div>
          <div className={`p-2 rounded-lg bg-${colorClass}/10 border border-${colorClass}/20`}>
            <SafeIcon icon={node.icon} className={`w-4 h-4 text-${colorClass}`} />
          </div>
        </div>
        <div className="mb-4">
          <div className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest mb-1">Variance (7D)</div>
          <div className={`text-2xl font-medium text-${colorClass}`}>{node.variance}</div>
        </div>
        {node.detail && (
          <div className="pt-4 border-t border-white/10 text-xs text-zinc-400 font-serif italic leading-relaxed">
            {node.detail}
          </div>
        )}
      </div>
    </div>
  );
};

export default HeatmapNode;
