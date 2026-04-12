import { LayoutDashboard, Map as MapIcon } from 'lucide-react';
import SafeIcon from '../../shared/SafeIcon';

const LayoutToggle = ({ layout, setLayout }) => (
  <div className="hidden md:flex bg-white/[0.02] border border-white/5 rounded-xl p-1 shrink-0 ml-2">
    <button
      onClick={() => setLayout('grid')}
      className={`px-4 py-2.5 rounded-lg text-[10px] font-medium transition-all flex items-center ${layout === 'grid' ? 'bg-white/10 text-white' : 'text-zinc-500 hover:text-white'}`}
    >
      <SafeIcon icon={LayoutDashboard} className="w-4 h-4" />
    </button>
    <button
      onClick={() => setLayout('map')}
      className={`px-4 py-2.5 rounded-lg text-[10px] font-medium transition-all flex items-center ${layout === 'map' ? 'bg-fuchsia-600/20 text-fuchsia-400 border border-fuchsia-500/30 shadow-[0_0_10px_rgba(217,70,239,0.3)]' : 'text-zinc-500 hover:text-white'}`}
    >
      <SafeIcon icon={MapIcon} className="w-4 h-4" />
    </button>
  </div>
);

export default LayoutToggle;
