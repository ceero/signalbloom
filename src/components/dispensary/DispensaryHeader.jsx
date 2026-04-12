import { Shield, Star, MapPin } from 'lucide-react';
import SafeIcon from '../shared/SafeIcon';

const DispensaryHeader = ({ dispensary }) => (
  <div className="flex flex-col lg:flex-row gap-12 mb-20 relative z-10">
    <div className="flex-1">
      <div className="flex items-center space-x-6 mb-10">
        <div className="w-20 h-20 bg-white/[0.03] border border-cyan-400/30 rounded-2xl flex items-center justify-center text-cyan-400 font-medium text-2xl shadow-[0_0_25px_rgba(34,211,238,0.2)]">
          {dispensary.logo}
        </div>
        <div>
          <div className="flex items-center space-x-2 text-cyan-400 text-[9px] font-mono uppercase tracking-[0.2em] mb-3">
            <SafeIcon icon={Shield} className="w-4 h-4" />
            <span>Verified Retailer</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-medium text-white tracking-tighter leading-none">{dispensary.name}</h1>
        </div>
      </div>
      <div className="flex flex-wrap gap-3 mb-8">
        <div className="flex items-center space-x-2 bg-white/[0.02] border border-white/5 px-4 py-2 rounded-full">
          <SafeIcon icon={Star} className="w-3.5 h-3.5 text-amber-500 fill-current" />
          <span className="font-medium text-white text-xs">{dispensary.rating}</span>
        </div>
        <div className="flex items-center space-x-2 bg-white/[0.02] border border-white/5 px-4 py-2 rounded-full text-xs font-medium text-zinc-300 tracking-tight">
          <SafeIcon icon={MapPin} className="w-3.5 h-3.5 text-cyan-400" />
          <span>{dispensary.distance} away</span>
        </div>
      </div>
      <p className="text-zinc-400 text-lg leading-relaxed font-serif italic max-w-xl">{dispensary.address}</p>
    </div>
  </div>
);

export default DispensaryHeader;
