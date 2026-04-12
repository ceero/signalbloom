import { Sparkles } from 'lucide-react';
import SafeIcon from '../../shared/SafeIcon';
import SearchPill from './SearchPill';
import CategoryPills from './CategoryPills';

const HeroSection = ({ searchQuery, setSearchQuery, location, setLocation, onSearch, onCategoryClick, onOpenBudtender }) => (
  <div className="text-center mb-32 px-2 relative flex flex-col items-center justify-center min-h-[45vh]">
    <div className="animate-fade-in-up">
      <button
        onClick={onOpenBudtender}
        className="inline-flex items-center space-x-3 px-5 py-2.5 bg-fuchsia-500/10 border border-fuchsia-500/30 rounded-full mb-12 backdrop-blur-md hover:bg-fuchsia-500/20 transition-all shadow-[0_0_20px_rgba(217,70,239,0.2)]"
      >
        <SafeIcon icon={Sparkles} className="w-4 h-4 text-fuchsia-500" />
        <span className="text-[10px] font-mono text-fuchsia-400 uppercase tracking-[0.2em]">✨ Ask AI Budtender</span>
      </button>
    </div>

    <h1 className="animate-fade-in-up delay-100 text-[12vw] md:text-[120px] font-medium text-white mb-10 tracking-tighter leading-[0.85]">
      Find the <br className="md:hidden" />
      <span className="font-serif italic text-zinc-400 font-light tracking-normal pr-4">true</span> price.
    </h1>

    <div className="animate-fade-in-up delay-200 w-full max-w-4xl">
      <SearchPill
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        location={location}
        setLocation={setLocation}
        onSearch={onSearch}
      />
    </div>

    <div className="animate-fade-in-up delay-300 w-full">
      <CategoryPills onCategoryClick={onCategoryClick} />
    </div>
  </div>
);

export default HeroSection;
