import { X, Sparkles } from 'lucide-react';
import SafeIcon from '../shared/SafeIcon';
import BasketItemList from './BasketItemList';
import BasketOptimizeResults from './BasketOptimizeResults';

const SmartBasketModal = ({ isOpen, onClose, basket, onRemove, isCalculating }) => {
  const totalPrice = basket.reduce((sum, item) => sum + item.price, 0);
  const totalAvgPrice = basket.reduce((sum, item) => sum + item.oldPrice, 0);
  const potentialSavings = totalAvgPrice - totalPrice;

  return (
    <div className={`fixed inset-0 z-[500] flex items-end sm:items-center justify-center transition-all duration-700 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />
      <div className={`w-full max-w-5xl max-h-[90vh] sm:max-h-[85vh] bg-[#0a0a0a] border border-white/10 rounded-t-[40px] sm:rounded-[40px] shadow-2xl relative z-10 flex flex-col transition-transform duration-700 ease-awwwards ${isOpen ? 'translate-y-0 scale-100' : 'translate-y-20 scale-95'}`}>
        <div className="flex items-center justify-between p-8 border-b border-white/5">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-fuchsia-500/10 border border-fuchsia-500/20 rounded-xl">
              <SafeIcon icon={Sparkles} className="w-5 h-5 text-fuchsia-500" />
            </div>
            <div>
              <h2 className="text-xl font-medium text-white tracking-tighter">Smart Basket Engine</h2>
              <div className="text-[9px] font-mono text-zinc-500 uppercase tracking-[0.2em]">Calculating optimal routes</div>
            </div>
          </div>
          <button onClick={onClose} className="p-2 bg-white/5 hover:bg-white/10 rounded-full transition-colors">
            <SafeIcon icon={X} className="w-5 h-5 text-white" />
          </button>
        </div>

        <div className="flex flex-col lg:flex-row flex-1 overflow-hidden">
          <BasketItemList basket={basket} onRemove={onRemove} totalPrice={totalPrice} />
          <div className="lg:w-7/12 p-8 lg:p-12 overflow-y-auto custom-scrollbar relative">
            <BasketOptimizeResults
              isCalculating={isCalculating}
              totalPrice={totalPrice}
              potentialSavings={potentialSavings}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SmartBasketModal;
