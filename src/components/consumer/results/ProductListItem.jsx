import { Check, Plus } from 'lucide-react';
import SafeIcon from '../../shared/SafeIcon';
import { MOCK_BRANDS } from '../../../data/brands';

const ProductListItem = ({ product, index, inBasket, onProductClick, onBrandClick, onDispensaryClick, onToggleBasket }) => {
  const brandData = MOCK_BRANDS.find(b => b.name === product.brand);

  return (
    <div
      onClick={() => onProductClick(product)}
      className="group flex flex-col sm:flex-row sm:items-center justify-between py-6 md:py-8 border-b border-white/5 hover:bg-white/[0.02] px-4 -mx-4 rounded-2xl cursor-pointer transition-colors duration-500"
    >
      <div className="flex items-center gap-6 md:gap-10 w-full sm:w-auto mb-6 sm:mb-0">
        <div className="hidden sm:block text-[10px] font-mono text-zinc-700">{(index + 1).toString().padStart(2, '0')}</div>
        <div>
          <div className="flex items-center space-x-3 mb-2">
            <h3 className="text-xl font-medium text-white tracking-tight group-hover:text-cyan-400 transition-colors">{product.name}</h3>
            <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest px-2 py-0.5 border border-white/10 rounded shrink-0">{product.type}</span>
            {product.priceDrop > 5 && (
              <span className="text-[9px] font-medium text-cyan-400 uppercase tracking-widest bg-cyan-400/10 px-2 py-0.5 rounded border border-cyan-400/20">Below Avg</span>
            )}
          </div>
          <div className="flex items-center space-x-4">
            {brandData && (
              <span
                onClick={(e) => { e.stopPropagation(); onBrandClick(brandData); }}
                className="text-xs text-fuchsia-400 hover:text-fuchsia-300 transition-colors font-medium border-r border-white/10 pr-4"
              >
                {product.brand}
              </span>
            )}
            <span
              onClick={(e) => { e.stopPropagation(); onDispensaryClick({ name: product.dispensary }); }}
              className="text-sm text-zinc-500 font-serif italic hover:text-zinc-300 transition-colors"
            >
              {product.dispensary}
            </span>
            <span className="text-xs text-zinc-600 font-medium group-hover:text-cyan-400 transition-colors">{product.distance}mi away</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-8">
        <div className="text-left sm:text-right">
          <div className="text-3xl font-medium text-white tracking-tighter">${product.price.toFixed(2)}</div>
          <div className="text-xs text-zinc-600 line-through font-serif italic">${product.oldPrice.toFixed(2)}</div>
        </div>
        <button
          onClick={(e) => { e.stopPropagation(); onToggleBasket(product); }}
          className={`w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-500 shrink-0 ${inBasket ? 'bg-fuchsia-600 border-fuchsia-500 shadow-[0_0_15px_rgba(217,70,239,0.4)] text-white' : 'border-white/10 hover:bg-white/10 text-zinc-400 hover:text-white'}`}
        >
          {inBasket ? <SafeIcon icon={Check} className="w-5 h-5" /> : <SafeIcon icon={Plus} className="w-5 h-5" />}
        </button>
      </div>
    </div>
  );
};

export default ProductListItem;
