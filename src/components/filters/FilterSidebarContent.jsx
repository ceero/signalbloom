import { X } from 'lucide-react';
import SafeIcon from '../shared/SafeIcon';
import PriceRangeFilter from './PriceRangeFilter';
import StrainTypeFilter from './StrainTypeFilter';
import DispensaryFilter from './DispensaryFilter';
import FreshnessFilter from './FreshnessFilter';

const FilterSidebarContent = ({ filters, setFilters, onClose }) => {
  const toggle = (key, value) =>
    setFilters(prev => {
      const current = prev[key];
      return {
        ...prev,
        [key]: current.includes(value) ? current.filter(v => v !== value) : [...current, value],
      };
    });

  return (
    <div className="space-y-10 p-8 lg:p-0">
      <div className="flex justify-between items-center lg:hidden mb-8">
        <h3 className="text-xl font-medium text-white tracking-tighter">Filters</h3>
        <button onClick={onClose} className="p-2 bg-white/5 rounded-full hover:bg-white/10 transition-colors">
          <SafeIcon icon={X} className="w-4 h-4" />
        </button>
      </div>

      <PriceRangeFilter
        maxPrice={filters.maxPrice}
        onChange={(val) => setFilters(p => ({ ...p, maxPrice: val }))}
      />
      <StrainTypeFilter
        selected={filters.strains}
        onChange={(val) => toggle('strains', val)}
      />
      <DispensaryFilter
        selected={filters.dispensaries}
        onChange={(val) => toggle('dispensaries', val)}
      />
      <FreshnessFilter
        value={filters.freshness}
        onChange={(val) => setFilters(p => ({ ...p, freshness: val }))}
      />

      <button
        onClick={onClose}
        className="w-full lg:hidden bg-fuchsia-600 text-white font-medium py-4 rounded-xl mt-8 transition-transform active:scale-95 shadow-[0_0_20px_rgba(217,70,239,0.4)]"
      >
        Apply Filters
      </button>
    </div>
  );
};

export default FilterSidebarContent;
