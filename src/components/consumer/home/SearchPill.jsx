import { Search } from 'lucide-react';
import SafeIcon from '../../shared/SafeIcon';
import LocationAutocomplete from '../../location/LocationAutocomplete';

const SearchPill = ({ searchQuery, setSearchQuery, location, setLocation, onSearch }) => (
  <div className="w-full max-w-4xl mt-8 relative z-20">
    <div className="flex flex-col md:flex-row items-center bg-[#0a0a0a] border border-white/10 rounded-[2rem] md:rounded-full p-2 transition-all duration-500 hover:border-white/20 focus-within:border-fuchsia-500/40 focus-within:ring-4 focus-within:ring-fuchsia-500/10 group shadow-2xl">
      <div className="w-full md:flex-1 flex items-center px-6 py-4 md:py-2">
        <SafeIcon icon={Search} className="w-5 h-5 text-zinc-600 mr-4 shrink-0 transition-colors duration-500 group-focus-within:text-fuchsia-500" />
        <input
          type="text"
          placeholder="Search strains, brands, or categories..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && onSearch()}
          className="bg-transparent border-none focus:ring-0 text-white w-full h-10 md:h-12 font-medium text-lg outline-none placeholder:text-zinc-600 tracking-tight"
        />
      </div>
      <div className="w-full h-px bg-white/10 md:hidden my-2" />
      <div className="w-full md:w-auto flex flex-col sm:flex-row items-center justify-between md:justify-end gap-2 h-full">
        <LocationAutocomplete location={location} setLocation={setLocation} />
        <button
          onClick={onSearch}
          className="w-full sm:w-auto h-[52px] bg-fuchsia-600 text-white font-medium px-10 rounded-[1.5rem] md:rounded-full hover:bg-fuchsia-500 active:scale-95 transition-all duration-300 text-sm tracking-widest uppercase shadow-[0_0_20px_rgba(217,70,239,0.3)] hover:shadow-[0_0_30px_rgba(217,70,239,0.5)]"
        >
          Search
        </button>
      </div>
    </div>
  </div>
);

export default SearchPill;
