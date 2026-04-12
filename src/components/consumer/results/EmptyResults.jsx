import { Search } from 'lucide-react';
import SafeIcon from '../../shared/SafeIcon';

const EmptyResults = ({ onResetFilters }) => (
  <div className="text-center py-32 bg-white/[0.01] border border-white/5 rounded-[40px]">
    <SafeIcon icon={Search} className="w-10 h-10 text-zinc-700 mx-auto mb-6 opacity-50" />
    <h3 className="text-2xl font-medium text-white mb-2 tracking-tighter">No results found</h3>
    <p className="text-zinc-500 font-serif italic mb-8">Try adjusting your filters or searching for something else.</p>
    <button
      onClick={onResetFilters}
      className="text-white font-medium uppercase tracking-[0.2em] text-[9px] hover:text-fuchsia-400 transition-colors border border-white/10 px-6 py-3 rounded-full hover:bg-white/5"
    >
      Reset Filters
    </button>
  </div>
);

export default EmptyResults;
