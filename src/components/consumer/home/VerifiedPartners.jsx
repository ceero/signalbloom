import { Shield, ThumbsUp, Clock, Award, Star } from 'lucide-react';
import SafeIcon from '../../shared/SafeIcon';
import { DISPENSARIES } from '../../../data/dispensaries';

const TRUST_ITEMS = [
  { icon: ThumbsUp, text: 'No promoted listings' },
  { icon: Clock,    text: 'Synced every 15 mins' },
  { icon: Award,    text: 'Verified Freshness' },
];

const VerifiedPartners = ({ onDispensaryClick }) => (
  <div className="border-t border-white/5 pt-32 mb-32 relative z-10">
    <div className="grid lg:grid-cols-12 gap-16 lg:gap-24">
      <div className="lg:col-span-5">
        <div className="w-14 h-14 border border-white/10 rounded-2xl flex items-center justify-center mb-10 bg-white/[0.02] shadow-[0_0_20px_rgba(217,70,239,0.1)]">
          <SafeIcon icon={Shield} className="w-6 h-6 text-fuchsia-500" />
        </div>
        <h2 className="text-5xl md:text-6xl font-medium text-white mb-8 tracking-tighter leading-[0.9]">
          Truth, <br /><span className="font-serif italic text-zinc-500 font-light">not ads.</span>
        </h2>
        <p className="text-lg text-zinc-400 font-medium leading-relaxed mb-12 max-w-sm">
          We don't take money for menu placement. Every listing is verified by our real-time sync engine.
        </p>
        <div className="space-y-6">
          {TRUST_ITEMS.map((item, i) => (
            <div key={i} className="flex items-center space-x-5 text-zinc-300 font-medium text-sm">
              <SafeIcon icon={item.icon} className="w-5 h-5 text-fuchsia-500 opacity-80" />
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="lg:col-span-7">
        <h3 className="text-2xl font-medium text-white tracking-tighter mb-10">Verified Partners</h3>
        <div className="space-y-3">
          {DISPENSARIES.map((d, i) => (
            <div
              key={i}
              onClick={() => onDispensaryClick(d)}
              className="flex items-center justify-between p-5 bg-white/[0.01] rounded-2xl border border-white/5 hover:border-fuchsia-500/30 hover:bg-white/[0.03] cursor-pointer group transition-colors duration-500"
            >
              <div className="flex items-center space-x-5">
                <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center font-medium text-white text-xs">{d.logo}</div>
                <div>
                  <div className="text-lg font-medium text-white group-hover:text-cyan-400 transition-colors duration-300 tracking-tight">{d.name}</div>
                  <div className="text-[9px] font-mono text-zinc-500 tracking-[0.2em] uppercase mt-1">{d.distance} • {d.deals} Deals</div>
                </div>
              </div>
              <div className="flex items-center space-x-2 bg-white/[0.02] px-3 py-1.5 rounded-lg border border-white/5">
                <SafeIcon icon={Star} className="w-3.5 h-3.5 text-amber-500 fill-current" />
                <span className="text-xs font-medium text-white">{d.rating}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default VerifiedPartners;
