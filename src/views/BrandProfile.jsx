import { useState, useMemo } from 'react';
import { ChevronRight, Search } from 'lucide-react';
import SafeIcon from '../components/shared/SafeIcon';
import BrandHeader from '../components/brand/BrandHeader';
import BrandProductItem from '../components/brand/BrandProductItem';
import { MOCK_PRODUCTS } from '../data/products';

const BrandProfile = ({ brand, location, onProductClick, onDispensaryClick, onBack, toggleBasket, basket }) => {
  const [query, setQuery] = useState('');

  const products = useMemo(() =>
    MOCK_PRODUCTS.filter(p =>
      p.brand === brand.name &&
      p.name.toLowerCase().includes(query.toLowerCase())
    ),
    [query, brand]
  );

  const activeDeals = products.filter(p => p.priceDrop > 0).length;
  const uniqueDispensaries = [...new Set(products.map(p => p.dispensary))].length;

  return (
    <div className="max-w-6xl mx-auto py-12 px-4 md:px-6 animate-in fade-in duration-700 relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-[400px] bg-fuchsia-600/10 blur-[150px] rounded-full pointer-events-none -z-10" />

      <button onClick={onBack} className="text-zinc-500 hover:text-fuchsia-400 mb-12 flex items-center font-medium uppercase tracking-[0.2em] text-[10px] group transition-colors">
        <SafeIcon icon={ChevronRight} className="w-4 h-4 rotate-180 mr-3 group-hover:-translate-x-1 transition-transform" /> Back
      </button>

      <BrandHeader brand={brand} uniqueDispensaries={uniqueDispensaries} activeDeals={activeDeals} />

      <div className="border-t border-white/10 pt-16 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <div>
            <h2 className="text-2xl md:text-3xl font-medium text-white tracking-tighter mb-2">Local Catalog.</h2>
            <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Discover {brand.name} in {location}</p>
          </div>
          <div className="relative w-full md:w-80">
            <SafeIcon icon={Search} className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input
              type="text"
              placeholder={`Search ${brand.name} products...`}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-white/[0.02] border border-white/10 rounded-full py-3.5 pl-12 pr-6 text-white font-medium outline-none focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/30 transition-colors tracking-tight text-sm"
            />
          </div>
        </div>

        <div className="border-t border-white/5">
          {products.length > 0 ? products.map((p, idx) => (
            <BrandProductItem
              key={p.id}
              product={p}
              index={idx}
              inBasket={basket.some(b => b.id === p.id)}
              onProductClick={onProductClick}
              onDispensaryClick={onDispensaryClick}
              onToggleBasket={toggleBasket}
            />
          )) : (
            <div className="text-center py-20">
              <p className="text-zinc-500 font-serif italic">No matching products found in this area.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BrandProfile;
