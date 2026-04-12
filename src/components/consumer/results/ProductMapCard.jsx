import { Check, Plus } from 'lucide-react';
import SafeIcon from '../../shared/SafeIcon';
import FreshnessBadge from '../../shared/FreshnessBadge';

const ProductMapCard = ({ product, inBasket, isHighlighted, isDimmed, onProductClick, onToggleBasket, onMouseEnter, onMouseLeave }) => (
  <div
    onClick={() => onProductClick(product)}
    onMouseEnter={onMouseEnter}
    onMouseLeave={onMouseLeave}
    className={`flex flex-col p-6 border rounded-3xl mb-4 cursor-pointer transition-all duration-300 ${isHighlighted ? 'bg-white/[0.04] border-white/20 scale-[1.02]' : 'bg-white/[0.01] border-white/5 hover:bg-white/[0.02]'} ${isDimmed ? 'opacity-30 grayscale' : 'opacity-100'}`}
  >
    <div className="flex justify-between items-start mb-4">
      <div>
        <h3 className="text-lg font-medium text-white tracking-tight mb-1">{product.name}</h3>
        <div className="text-xs text-zinc-500 font-serif italic">{product.dispensary} • {product.distance}mi</div>
      </div>
      <div className="text-right">
        <div className="text-2xl font-medium text-white tracking-tighter">${product.price.toFixed(2)}</div>
        {product.priceDrop > 5 && <div className="text-[9px] font-mono text-fuchsia-500 uppercase tracking-widest mt-1">Below Avg</div>}
      </div>
    </div>
    <div className="flex justify-between items-center pt-4 border-t border-white/5">
      <FreshnessBadge minutes={product.updated} />
      <button
        onClick={(e) => { e.stopPropagation(); onToggleBasket(product); }}
        className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 ${inBasket ? 'bg-fuchsia-600 border-fuchsia-500 text-white' : 'border-white/10 text-zinc-400 hover:text-white'}`}
      >
        {inBasket ? <SafeIcon icon={Check} className="w-3 h-3" /> : <SafeIcon icon={Plus} className="w-3 h-3" />}
      </button>
    </div>
  </div>
);

export default ProductMapCard;
