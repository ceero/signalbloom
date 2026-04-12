import { MOCK_HEATMAP_DATA } from '../../../data/heatmap';

const AnomaliesFeed = () => {
  const anomalies = MOCK_HEATMAP_DATA.filter(n => n.status !== 'stable');

  return (
    <div className="bg-[#0a0a0a] border border-white/5 rounded-[32px] p-8">
      <h3 className="text-lg font-medium text-white mb-6">Market Anomalies Feed</h3>
      <div className="space-y-2">
        {anomalies.map((node, i) => (
          <div
            key={i}
            className="flex items-center justify-between p-4 bg-white/[0.02] rounded-xl hover:bg-white/[0.04] transition-colors cursor-pointer border border-transparent hover:border-white/5"
          >
            <div className="flex items-center space-x-4">
              <div className={`w-2 h-2 rounded-full ${node.status === 'volatile' ? 'bg-fuchsia-500 shadow-[0_0_8px_rgba(217,70,239,0.6)]' : 'bg-lime-400 shadow-[0_0_8px_rgba(163,230,53,0.6)]'}`} />
              <span className="text-sm font-medium text-white">{node.name}</span>
            </div>
            <div className="text-xs font-mono text-zinc-500">{node.variance} WoW</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AnomaliesFeed;
