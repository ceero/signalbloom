import { Check, Plus, ArrowUpRight } from 'lucide-react';
import SafeIcon from '../../shared/SafeIcon';

const PriceBlock = ({ product, inBasket, onToggleBasket }) => (
  <div className="bg-white/[0.02] border border-white/5 rounded-[3rem] p-8 md:p-12 relative overflow-hidden mb-12 group hover:border-fuchsia-500/20 transition-colors duration-700">
    <div className="flex flex-col md:flex-row justify-between md:items-end mb-12 gap-8 relative z-10">
      <div>
        <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-[0.2em] mb-4">Live Best Price</div>
        <div className="text-6xl md:text-8xl font-medium text-white tracking-tighter leading-none">${product.price.toFixed(2)}</div>
      </div>
      <div className="bg-[#0a0a0a] p-5 rounded-2xl border border-white/5">
        <div className="text-[9px] font-mono text-zinc-500 uppercase tracking-[0.2em] mb-2">30-Day Market</div>
        <div className="text-lg font-medium text-white tracking-tight">$28.00 — $42.00</div>
        <div className="text-[9px] text-fuchsia-500 font-mono mt-2 uppercase tracking-widest">Avg: $34.20</div>
      </div>
    </div>
    <div className="flex gap-4">
      <button className="flex-1 bg-white text-black font-medium py-5 rounded-2xl text-sm uppercase tracking-widest hover:bg-zinc-200 active:scale-95 transition-all flex items-center justify-center space-x-3">
        <span>Check Inventory</span>
        <SafeIcon icon={ArrowUpRight} className="w-4 h-4" />
      </button>
      <button
        onClick={onToggleBasket}
        className={`px-8 rounded-2xl border flex items-center justify-center transition-all duration-500 shrink-0 ${inBasket ? 'bg-fuchsia-600 border-fuchsia-500 shadow-[0_0_15px_rgba(217,70,239,0.4)] text-white' : 'border-white/10 hover:bg-white/10 text-zinc-400 hover:text-white'}`}
      >
        {inBasket ? <SafeIcon icon={Check} className="w-5 h-5" /> : <SafeIcon icon={Plus} className="w-5 h-5" />}
      </button>
    </div>
  </div>
);

export default PriceBlock;
