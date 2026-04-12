import { Target, Award, MapPin, Zap } from 'lucide-react';
import SafeIcon from '../shared/SafeIcon';

const BrandHeader = ({ brand, uniqueDispensaries, activeDeals }) => (
  <div className="flex flex-col lg:flex-row gap-12 mb-20 relative z-10">
    <div className="flex-1">
      <div className="flex items-center space-x-6 mb-10">
        <div className="w-20 h-20 bg-black border border-fuchsia-500/50 rounded-2xl flex items-center justify-center text-fuchsia-500 font-serif italic text-3xl shadow-[0_0_30px_rgba(217,70,239,0.3)]">
          {brand.logo}
        </div>
        <div>
          <div className="flex items-center space-x-2 text-fuchsia-500 text-[9px] font-mono uppercase tracking-[0.2em] mb-3">
            <SafeIcon icon={Target} className="w-4 h-4" />
            <span>Verified Brand Partner</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-medium text-white tracking-tighter leading-none">{brand.name}</h1>
        </div>
      </div>
      <div className="flex flex-wrap gap-3 mb-8">
        <div className="flex items-center space-x-2 bg-white/[0.02] border border-white/5 px-4 py-2 rounded-full text-xs font-medium text-zinc-300 tracking-tight">
          <SafeIcon icon={Award} className="w-3.5 h-3.5 text-amber-500" />
          <span>{brand.tier} Quality</span>
        </div>
        <div className="flex items-center space-x-2 bg-white/[0.02] border border-white/5 px-4 py-2 rounded-full text-xs font-medium text-zinc-300 tracking-tight">
          <SafeIcon icon={MapPin} className="w-3.5 h-3.5 text-cyan-400" />
          <span>Available at {uniqueDispensaries} locations</span>
        </div>
        <div className="flex items-center space-x-2 bg-fuchsia-500/10 border border-fuchsia-500/20 px-4 py-2 rounded-full text-[10px] font-medium text-fuchsia-500 uppercase tracking-widest">
          <SafeIcon icon={Zap} className="w-3.5 h-3.5" />
          <span>{activeDeals} Active Deals</span>
        </div>
      </div>
      <p className="text-zinc-400 text-lg leading-relaxed font-serif italic max-w-xl">{brand.description}</p>
    </div>
  </div>
);

export default BrandHeader;
