import { useState, useMemo } from 'react';
import AIBudtenderModal from '../components/budtender/AIBudtenderModal';
import ResultsHeader from '../components/consumer/results/ResultsHeader';
import FilterSidebar from '../components/filters/FilterSidebar';
import MobileFilterDrawer from '../components/filters/MobileFilterDrawer';
import ProductListItem from '../components/consumer/results/ProductListItem';
import ProductMapCard from '../components/consumer/results/ProductMapCard';
import MapView from '../components/consumer/results/MapView';
import EmptyResults from '../components/consumer/results/EmptyResults';
import { MOCK_PRODUCTS } from '../data/products';
import { DISPENSARIES } from '../data/dispensaries';

const DEFAULT_FILTERS = { maxPrice: 80, strains: [], dispensaries: [], freshness: 99999 };

const ConsumerResults = ({
  searchQuery, selectedCategory, location,
  onBack, onProductClick, onDispensaryClick, onBrandClick,
  basket, toggleBasket,
}) => {
  const [layout, setLayout] = useState('grid');
  const [sortBy, setSortBy] = useState('price');
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);
  const [isBudtenderOpen, setIsBudtenderOpen] = useState(false);
  const [hoveredProduct, setHoveredProduct] = useState(null);
  const [hoveredDispensary, setHoveredDispensary] = useState(null);

  const filtered = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return MOCK_PRODUCTS
      .filter(p => {
        const matchesSearch = p.name.toLowerCase().includes(q) || p.dispensary.toLowerCase().includes(q) || p.brand?.toLowerCase().includes(q);
        const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
        const matchesPrice = p.price <= filters.maxPrice;
        const matchesStrain = filters.strains.length === 0 || filters.strains.includes(p.type);
        const matchesDisp = filters.dispensaries.length === 0 || filters.dispensaries.includes(p.dispensary);
        const matchesFresh = p.updated <= filters.freshness;
        return matchesSearch && matchesCategory && matchesPrice && matchesStrain && matchesDisp && matchesFresh;
      })
      .sort((a, b) => {
        if (sortBy === 'price') return a.price - b.price;
        if (sortBy === 'distance') return a.distance - b.distance;
        return b.priceDrop - a.priceDrop;
      });
  }, [searchQuery, selectedCategory, filters, sortBy]);

  const mapDispensaries = useMemo(() =>
    DISPENSARIES
      .map(d => ({ ...d, products: filtered.filter(p => p.dispensary === d.name) }))
      .filter(d => d.products.length > 0),
    [filtered]
  );

  const activeFiltersCount = filters.strains.length + filters.dispensaries.length;

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 pt-8 lg:pt-12 animate-in fade-in duration-700">
      <AIBudtenderModal isOpen={isBudtenderOpen} setIsOpen={setIsBudtenderOpen} catalog={filtered} onProductClick={onProductClick} />

      <ResultsHeader
        count={filtered.length}
        location={location}
        sortBy={sortBy}
        setSortBy={setSortBy}
        layout={layout}
        setLayout={setLayout}
        activeFiltersCount={activeFiltersCount}
        onBack={onBack}
        onOpenBudtender={() => setIsBudtenderOpen(true)}
        onOpenMobileFilter={() => setIsFilterDrawerOpen(true)}
      />

      <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
        <MobileFilterDrawer isOpen={isFilterDrawerOpen} onClose={() => setIsFilterDrawerOpen(false)} filters={filters} setFilters={setFilters} />

        {layout === 'grid' && <FilterSidebar filters={filters} setFilters={setFilters} />}

        <div className={layout === 'grid' ? 'lg:col-span-9' : 'lg:col-span-12'}>
          {filtered.length === 0 ? (
            <EmptyResults onResetFilters={() => setFilters(DEFAULT_FILTERS)} />
          ) : layout === 'grid' ? (
            <div className="border-t border-white/5 pt-4">
              {filtered.map((p, i) => (
                <ProductListItem
                  key={p.id}
                  product={p}
                  index={i}
                  inBasket={basket.some(b => b.id === p.id)}
                  onProductClick={onProductClick}
                  onBrandClick={onBrandClick}
                  onDispensaryClick={onDispensaryClick}
                  onToggleBasket={toggleBasket}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col lg:flex-row gap-8 animate-in fade-in duration-500 h-[calc(100vh-280px)]">
              <div className="w-full lg:w-5/12 flex flex-col overflow-y-auto pr-4 custom-scrollbar h-full">
                <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-6">Found in {mapDispensaries.length} Locations</div>
                {filtered.map(p => (
                  <ProductMapCard
                    key={p.id}
                    product={p}
                    inBasket={basket.some(b => b.id === p.id)}
                    isHighlighted={hoveredProduct === p.id || hoveredDispensary === p.dispensary}
                    isDimmed={hoveredDispensary !== null && hoveredDispensary !== p.dispensary}
                    onProductClick={onProductClick}
                    onToggleBasket={toggleBasket}
                    onMouseEnter={() => setHoveredProduct(p.id)}
                    onMouseLeave={() => setHoveredProduct(null)}
                  />
                ))}
              </div>
              <MapView
                dispensaries={mapDispensaries}
                hoveredDispensary={hoveredDispensary}
                onPinEnter={setHoveredDispensary}
                onPinLeave={() => setHoveredDispensary(null)}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ConsumerResults;
