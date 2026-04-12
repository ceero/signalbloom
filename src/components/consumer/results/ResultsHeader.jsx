import { ChevronRight, Sparkles, Sliders } from 'lucide-react';
import SafeIcon from '../../shared/SafeIcon';
import SortBar from './SortBar';
import LayoutToggle from './LayoutToggle';

const ResultsHeader = ({ count, location, sortBy, setSortBy, layout, setLayout, activeFiltersCount, onBack, onOpenBudtender, onOpenMobileFilter }) => (
  <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-8 gap-8 border-b border-white/5 pb-8">
    <div className="w-full lg:w-auto">
      <div className="text-[9px] font-mono text-fuchsia-500 uppercase tracking-[0.2em] mb-4 flex items-center">
        <span className="cursor-pointer hover:text-fuchsia-400 transition-colors" onClick={onBack}>Home</span>
        <SafeIcon icon={ChevronRight} className="w-3 h-3 mx-3" />
        <span className="text-zinc-400">Search Results</span>
      </div>
      <h2 className="text-4xl md:text-5xl font-medium text-white tracking-tighter leading-none">
        {count} matches <span className="font-serif italic text-zinc-500 font-light">in {location}</span>
      </h2>
    </div>

    <div className="flex items-center space-x-3 w-full sm:w-auto overflow-x-auto no-scrollbar pb-2 sm:pb-0">
      <button
        onClick={onOpenBudtender}
        className="flex items-center justify-center px-5 py-2.5 bg-fuchsia-600/10 text-fuchsia-400 hover:bg-fuchsia-600/20 border border-fuchsia-500/30 rounded-xl shrink-0 transition-colors shadow-[0_0_15px_rgba(217,70,239,0.2)]"
      >
        <SafeIcon icon={Sparkles} className="w-4 h-4 mr-2" />
        <span className="text-[10px] font-medium uppercase tracking-[0.1em]">✨ Ask AI</span>
      </button>

      <button
        onClick={onOpenMobileFilter}
        className="lg:hidden flex items-center justify-center px-4 py-2.5 text-zinc-400 hover:text-white transition-colors bg-white/5 rounded-xl shrink-0 border border-white/5"
      >
        <SafeIcon icon={Sliders} className="w-4 h-4 mr-3" />
        <span className="text-[9px] font-mono uppercase tracking-[0.1em]">Filter {activeFiltersCount > 0 && `(${activeFiltersCount})`}</span>
      </button>

      <div className="hidden sm:block text-[9px] font-mono text-zinc-600 uppercase tracking-[0.2em] px-2 shrink-0">Sort By</div>
      <SortBar sortBy={sortBy} setSortBy={setSortBy} />
      <LayoutToggle layout={layout} setLayout={setLayout} />
    </div>
  </div>
);

export default ResultsHeader;
