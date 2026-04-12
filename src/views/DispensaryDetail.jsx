import { useState, useMemo } from 'react';
import { ChevronRight, Search } from 'lucide-react';
import SafeIcon from '../components/shared/SafeIcon';
import DispensaryHeader from '../components/dispensary/DispensaryHeader';
import DispensaryMenuItem from '../components/dispensary/DispensaryMenuItem';
import { MOCK_PRODUCTS } from '../data/products';

const DispensaryDetail = ({ dispensary, onProductClick, onBrandClick, onBack, toggleBasket, basket }) => {
  const [query, setQuery] = useState('');

  const products = useMemo(() =>
    MOCK_PRODUCTS.filter(p =>
      p.dispensary === dispensary.name &&
      p.name.toLowerCase().includes(query.toLowerCase())
    ),
    [query, dispensary]
  );

  return (
    <div className="max-w-6xl mx-auto py-12 px-4 md:px-6 animate-in fade-in duration-700">
      <button onClick={onBack} className="text-zinc-500 hover:text-fuchsia-400 mb-12 flex items-center font-medium uppercase tracking-[0.2em] text-[10px] group transition-colors">
        <SafeIcon icon={ChevronRight} className="w-4 h-4 rotate-180 mr-3 group-hover:-translate-x-1 transition-transform" /> Back to Discover
      </button>

      <DispensaryHeader dispensary={dispensary} />

      <div className="border-t border-white/10 pt-16 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <h2 className="text-2xl md:text-3xl font-medium text-white tracking-tighter">Verified Menu.</h2>
          <div className="relative w-full md:w-80">
            <SafeIcon icon={Search} className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input
              type="text"
              placeholder={`Search ${dispensary.name}...`}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-white/[0.02] border border-white/10 rounded-full py-3.5 pl-12 pr-6 text-white font-medium outline-none focus:border-cyan-400/50 focus:ring-1 focus:ring-cyan-400/30 transition-colors tracking-tight text-sm"
            />
          </div>
        </div>

        <div className="border-t border-white/5">
          {products.map(p => (
            <DispensaryMenuItem
              key={p.id}
              product={p}
              inBasket={basket.some(b => b.id === p.id)}
              onProductClick={onProductClick}
              onBrandClick={onBrandClick}
              onToggleBasket={toggleBasket}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default DispensaryDetail;
