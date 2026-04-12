import { Check } from 'lucide-react';
import SafeIcon from '../shared/SafeIcon';

const STRAINS = ['Sativa', 'Indica', 'Hybrid'];

const StrainTypeFilter = ({ selected, onChange }) => (
  <div>
    <h4 className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest mb-6">Strain Type</h4>
    <div className="grid grid-cols-2 lg:grid-cols-1 gap-3">
      {STRAINS.map(type => {
        const active = selected.includes(type);
        return (
          <label key={type} className="flex items-center group cursor-pointer p-4 lg:p-0 bg-white/[0.02] lg:bg-transparent border lg:border-0 border-white/5 rounded-xl hover:bg-white/[0.04] transition-colors">
            <div className={`w-4 h-4 rounded-sm border flex items-center justify-center transition-all duration-300 ${active ? 'bg-fuchsia-600 border-fuchsia-500 shadow-[0_0_10px_rgba(217,70,239,0.5)]' : 'bg-transparent border-white/20 group-hover:border-fuchsia-500/50'}`}>
              {active && <SafeIcon icon={Check} className="w-3 h-3 text-white stroke-[3px]" />}
            </div>
            <span className={`ml-4 text-sm font-medium transition-colors ${active ? 'text-white' : 'text-zinc-400 group-hover:text-zinc-200'}`}>{type}</span>
          </label>
        );
      })}
    </div>
  </div>
);

export default StrainTypeFilter;
