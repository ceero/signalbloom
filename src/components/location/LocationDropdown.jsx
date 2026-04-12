import { Navigation, MapPin, Check } from 'lucide-react';
import SafeIcon from '../shared/SafeIcon';
import { MOCK_LOCATIONS } from '../../data/locations';

const LocationDropdown = ({ query, location, onSelect }) => {
  const filtered = query
    ? MOCK_LOCATIONS.filter(l => l.name.toLowerCase().includes(query.toLowerCase()))
    : MOCK_LOCATIONS.slice(0, 4);

  return (
    <div className="absolute top-full left-0 mt-4 w-full md:w-64 bg-[#0a0a0a] border border-white/10 rounded-2xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.8)] z-[500] overflow-hidden animate-in fade-in slide-in-from-top-2 duration-300">
      <div className="p-2 border-b border-white/5 bg-white/[0.02]">
        <button className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl hover:bg-white/5 transition-all duration-300 text-left group/btn">
          <div className="p-2 bg-fuchsia-500/10 rounded-xl group-hover/btn:bg-fuchsia-500/20 transition-colors border border-fuchsia-500/20">
            <SafeIcon icon={Navigation} className="w-4 h-4 text-fuchsia-500" />
          </div>
          <div>
            <div className="text-sm font-medium text-white tracking-tight">Use Current Location</div>
            <div className="text-[9px] font-mono uppercase tracking-widest text-zinc-500">Find dispensaries</div>
          </div>
        </button>
      </div>
      <div className="max-h-64 overflow-y-auto custom-scrollbar pb-2">
        <div className="px-5 pt-5 pb-3 text-[9px] font-mono text-zinc-600 uppercase tracking-widest">Active Markets</div>
        {filtered.map(loc => (
          <button
            key={loc.id}
            onClick={() => onSelect(loc.name)}
            className="w-full flex items-center justify-between px-5 py-3 hover:bg-white/5 transition-all duration-300 text-left group/item"
          >
            <div className="flex items-center space-x-3">
              <SafeIcon icon={MapPin} className="w-4 h-4 text-zinc-700 group-hover/item:text-cyan-400 transition-colors duration-500" />
              <span className="text-sm font-medium text-zinc-400 group-hover/item:text-white transition-colors tracking-tight">{loc.name}</span>
            </div>
            {location === loc.name && <SafeIcon icon={Check} className="w-4 h-4 text-cyan-400" />}
          </button>
        ))}
      </div>
    </div>
  );
};

export default LocationDropdown;
