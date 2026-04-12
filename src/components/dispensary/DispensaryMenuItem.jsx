import { Check, Plus } from 'lucide-react';
import SafeIcon from '../shared/SafeIcon';
import { MOCK_BRANDS } from '../../data/brands';

const DispensaryMenuItem = ({ product, inBasket, onProductClick, onBrandClick, onToggleBasket }) => {
  const brandData = MOCK_BRANDS.find(b => b.name === product.brand);

  return (
    <div
      onClick={() => onProductClick(product)}
      className="group flex flex-col sm:flex-row sm:items-center justify-between py-6 border-b border-white/5 hover:bg-white/[0.02] px-4 -mx-4 rounded-2xl transition-colors duration-500 cursor-pointer"
    >
      <div className="flex items-center gap-6 w-full sm:w-auto mb-4 sm:mb-0">
        <div>
          <div className="flex items-center space-x-3 mb-1">
            <h3 className="text-lg font-medium text-white tracking-tight group-hover:text-cyan-400 transition-colors">{product.name}</h3>
            <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest px-2 py-0.5 border border-white/10 rounded shrink-0">{product.type}</span>
          </div>
          <div className="flex items-center space-x-3">
            {brandData && (
              <span
                onClick={(e) => { e.stopPropagation(); onBrandClick(brandData); }}
                className="text-xs text-fuchsia-400 hover:text-fuchsia-300 transition-colors font-medium border-r border-white/10 pr-3 cursor-pointer"
              >
                {product.brand}
              </span>
            )}
            <span className="text-xs text-zinc-500 font-serif italic">{product.thc} THC</span>
          </div>
        </div>
      </div>
      <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-8">
        <div className="text-left sm:text-right">
          <div className="text-2xl font-medium text-white tracking-tighter">${product.price.toFixed(2)}</div>
        </div>
        <button
          onClick={(e) => { e.stopPropagation(); onToggleBasket(product); }}
          className={`w-10 h-10 rounded-full border flex items-center justify-center transition-all duration-500 shrink-0 ${inBasket ? 'bg-fuchsia-600 border-fuchsia-500 shadow-[0_0_15px_rgba(217,70,239,0.4)] text-white' : 'border-white/10 hover:bg-white/10 text-zinc-400 hover:text-white'}`}
        >
          {inBasket ? <SafeIcon icon={Check} className="w-4 h-4" /> : <SafeIcon icon={Plus} className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
};

export default DispensaryMenuItem;
