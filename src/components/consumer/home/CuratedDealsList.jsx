import { Check, Plus, ArrowRight } from 'lucide-react';
import SafeIcon from '../../shared/SafeIcon';
import { MOCK_PRODUCTS } from '../../../data/products';
import { MOCK_BRANDS } from '../../../data/brands';

const CuratedDealsList = ({ basket, toggleBasket, onProductClick, onBrandClick, onDispensaryClick, onViewAll }) => (
  <div className="mb-48 relative z-10">
    <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
      <div>
        <h2 className="text-4xl md:text-6xl font-medium text-white tracking-tighter leading-none mb-6">
          Curated <span className="font-serif italic text-zinc-500 font-light">Drops.</span>
        </h2>
        <p className="text-zinc-500 font-serif italic text-lg">Verified below-average prices in your area.</p>
      </div>
      <button
        onClick={onViewAll}
        className="flex items-center text-white font-mono text-[9px] uppercase tracking-[0.2em] group border border-white/10 px-6 py-3 rounded-full hover:bg-white/5 hover:border-fuchsia-500/30 transition-colors duration-500"
      >
        <span>View All</span>
        <SafeIcon icon={ArrowRight} className="w-4 h-4 ml-3 group-hover:translate-x-1 group-hover:text-fuchsia-400 transition-all duration-500 ease-out" />
      </button>
    </div>

    <div className="border-t border-white/5 flex flex-col w-full">
      {MOCK_PRODUCTS.slice(0, 4).map((p, idx) => {
        const inBasket = basket.some(b => b.id === p.id);
        const brandData = MOCK_BRANDS.find(b => b.name === p.brand);
        return (
          <div
            key={p.id}
            onClick={() => onProductClick(p)}
            className="group flex flex-col md:flex-row md:items-center justify-between py-8 md:py-10 border-b border-white/5 hover:bg-white/[0.02] hover:border-fuchsia-500/20 px-4 -mx-4 rounded-2xl cursor-pointer transition-all duration-500"
          >
            <div className="flex items-center gap-6 md:gap-10 w-full md:w-auto mb-6 md:mb-0">
              <span className="text-[10px] font-mono text-zinc-700 hidden md:block">0{idx + 1}</span>
              <div>
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-2xl md:text-3xl font-medium text-white tracking-tighter group-hover:text-cyan-400 transition-colors duration-500">{p.name}</h3>
                  <span className="text-[9px] font-medium text-cyan-400 uppercase tracking-widest px-2 py-0.5 border border-cyan-400/20 bg-cyan-400/10 rounded hidden sm:block">Below Avg</span>
                </div>
                <div className="flex items-center space-x-3">
                  {brandData && (
                    <span
                      onClick={(e) => { e.stopPropagation(); onBrandClick(brandData); }}
                      className="text-sm font-medium text-fuchsia-400 hover:text-fuchsia-300 transition-colors border-r border-white/10 pr-3 cursor-pointer"
                    >
                      {p.brand}
                    </span>
                  )}
                  <span className="text-sm text-zinc-500 font-serif italic">{p.dispensary}</span>
                  <span className="text-[9px] font-mono text-zinc-600 uppercase tracking-widest border border-white/10 px-2 py-0.5 rounded hidden sm:block">{p.type}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between md:justify-end w-full md:w-auto gap-8">
              <div className="text-left md:text-right">
                <div className="text-4xl font-medium text-white tracking-tighter">${p.price.toFixed(2)}</div>
                <div className="text-[10px] font-mono text-fuchsia-500 tracking-[0.2em] uppercase mt-2">Save ${p.priceDrop}</div>
              </div>
              <button
                onClick={(e) => { e.stopPropagation(); toggleBasket(p); }}
                className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-500 shrink-0 ${inBasket ? 'bg-fuchsia-600 border-fuchsia-500 shadow-[0_0_15px_rgba(217,70,239,0.4)] text-white' : 'border-white/10 hover:bg-white/20 text-zinc-400 hover:text-white'}`}
              >
                {inBasket ? <SafeIcon icon={Check} className="w-5 h-5" /> : <SafeIcon icon={Plus} className="w-5 h-5" />}
              </button>
            </div>
          </div>
        );
      })}
    </div>
  </div>
);

export default CuratedDealsList;
