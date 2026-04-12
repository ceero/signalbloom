import { TrendingUp } from 'lucide-react';
import SafeIcon from '../../shared/SafeIcon';

const KPIS = [
  { label: 'Live Global Index',    val: '$28.00', trend: '+2.4%',  color: 'text-lime-400' },
  { label: 'Inventory Freshness',  val: '99.8%',  trend: 'Stable', color: 'text-cyan-400' },
  { label: 'Stagnant Inventory',   val: '14.2%',  trend: '-1.1%',  color: 'text-lime-400' },
];

const OverviewKPIGrid = () => (
  <div className="bg-white/5 grid grid-cols-1 md:grid-cols-3 gap-px mb-12 border border-white/5 rounded-3xl overflow-hidden">
    {KPIS.map((stat, i) => (
      <div key={i} className="bg-[#050505] p-8 relative">
        <div className="text-zinc-500 text-[9px] font-mono uppercase tracking-[0.2em] mb-4">{stat.label}</div>
        <div className="text-4xl font-medium text-white mb-4 tracking-tighter font-serif">{stat.val}</div>
        <div className={`flex items-center ${stat.color} text-[10px] font-mono uppercase tracking-widest`}>
          <SafeIcon icon={TrendingUp} className="w-3 h-3 mr-2" /> {stat.trend}
        </div>
      </div>
    ))}
  </div>
);

export default OverviewKPIGrid;
