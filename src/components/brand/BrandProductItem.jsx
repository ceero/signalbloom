import { Check, Plus } from 'lucide-react';
import SafeIcon from '../shared/SafeIcon';

const BrandProductItem = ({ product, index, inBasket, onProductClick, onDispensaryClick, onToggleBasket }) => (
  <div
    onClick={() => onProductClick(product)}
    className="group flex flex-col sm:flex-row sm:items-center justify-between py-6 border-b border-white/5 hover:bg-white/[0.02] px-4 -mx-4 rounded-2xl transition-colors duration-500 cursor-pointer relative overflow-hidden"
  >
    <div className="flex items-center gap-6 w-full sm:w-auto mb-4 sm:mb-0 relative z-10">
      <span className="text-[10px] font-mono text-zinc-700 hidden sm:block">{(index + 1).toString().padStart(2, '0')}</span>
      <div>
        <div className="flex items-center space-x-3 mb-1">
          <h3 className="text-lg font-medium text-white tracking-tight group-hover:text-fuchsia-400 transition-colors">{product.name}</h3>
          <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest px-2 py-0.5 border border-white/10 rounded shrink-0">{product.type}</span>
          {product.priceDrop > 5 && (
            <span className="text-[9px] font-medium text-cyan-400 uppercase tracking-widest bg-cyan-400/10 px-2 py-0.5 rounded border border-cyan-400/20">Deal</span>
          )}
        </div>
        <div className="flex items-center space-x-4">
          <span
            onClick={(e) => { e.stopPropagation(); onDispensaryClick({ name: product.dispensary }); }}
            className="text-xs text-cyan-400 hover:text-cyan-300 transition-colors font-medium border-r border-white/10 pr-3 cursor-pointer"
          >
            {product.dispensary}
          </span>
          <span className="text-xs text-zinc-600 font-medium">{product.distance}mi away</span>
        </div>
      </div>
    </div>
    <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-8 relative z-10">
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

export default BrandProductItem;
