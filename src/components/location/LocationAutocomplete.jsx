import { useState, useEffect, useRef } from 'react';
import { MapPin, X } from 'lucide-react';
import SafeIcon from '../shared/SafeIcon';
import LocationDropdown from './LocationDropdown';

const LocationAutocomplete = ({ location, setLocation }) => {
  const [query, setQuery] = useState(location);
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
        setQuery(location);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [location]);

  const handleSelect = (name) => {
    setLocation(name);
    setQuery(name);
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className="relative h-full flex items-center group w-full md:w-auto md:border-l border-white/10 md:pl-4 lg:pl-6 ml-2 transition-colors duration-500">
      <div className="flex items-center py-4 md:py-2 w-full h-full">
        <SafeIcon icon={MapPin} className={`w-4 h-4 mr-3 transition-colors duration-500 ${isOpen ? 'text-fuchsia-500' : 'text-zinc-500 group-hover:text-fuchsia-400'}`} />
        <input
          type="text"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setIsOpen(true); }}
          onFocus={() => setIsOpen(true)}
          placeholder="Market..."
          className="bg-transparent border-none focus:ring-0 text-white font-medium tracking-tight w-full md:w-32 lg:w-40 placeholder:text-zinc-600 outline-none text-base"
        />
        {query && (
          <button onClick={() => { setQuery(''); setLocation(''); }} className="p-1 hover:text-white text-zinc-600 transition-colors">
            <SafeIcon icon={X} className="w-3 h-3" />
          </button>
        )}
      </div>
      {isOpen && (
        <LocationDropdown query={query} location={location} onSelect={handleSelect} />
      )}
    </div>
  );
};

export default LocationAutocomplete;
