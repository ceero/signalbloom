import { Check } from 'lucide-react';
import SafeIcon from '../shared/SafeIcon';
import { DISPENSARIES } from '../../data/dispensaries';

const DispensaryFilter = ({ selected, onChange }) => (
  <div>
    <h4 className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest mb-6">Dispensary</h4>
    <div className="space-y-3 max-h-48 overflow-y-auto pr-4 custom-scrollbar">
      {DISPENSARIES.map(disp => {
        const active = selected.includes(disp.name);
        return (
          <label key={disp.id} className="flex items-center group cursor-pointer py-1">
            <div className={`w-4 h-4 min-w-[16px] rounded-sm border flex items-center justify-center transition-all duration-300 ${active ? 'bg-fuchsia-600 border-fuchsia-500 shadow-[0_0_10px_rgba(217,70,239,0.5)]' : 'bg-transparent border-white/20 group-hover:border-fuchsia-500/50'}`}>
              {active && <SafeIcon icon={Check} className="w-3 h-3 text-white stroke-[3px]" />}
            </div>
            <span className={`ml-4 text-sm font-medium truncate transition-colors ${active ? 'text-white' : 'text-zinc-400 group-hover:text-zinc-200'}`}>{disp.name}</span>
          </label>
        );
      })}
    </div>
  </div>
);

export default DispensaryFilter;
