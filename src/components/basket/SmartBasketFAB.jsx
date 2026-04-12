import { ShoppingCart } from 'lucide-react';
import SafeIcon from '../shared/SafeIcon';

const SmartBasketFAB = ({ count, onClick, visible }) => (
  <div className={`fixed bottom-8 left-1/2 -translate-x-1/2 z-[400] transition-all duration-500 ease-awwwards ${visible ? 'translate-y-0 opacity-100' : 'translate-y-24 opacity-0 pointer-events-none'}`}>
    <button
      onClick={onClick}
      className="flex items-center space-x-4 bg-fuchsia-600/90 backdrop-blur-xl border border-fuchsia-400/50 px-6 py-4 rounded-full shadow-[0_10px_40px_-10px_rgba(217,70,239,0.8)] hover:scale-105 active:scale-95 transition-all duration-300"
    >
      <div className="relative">
        <SafeIcon icon={ShoppingCart} className="w-5 h-5 text-white" />
        <div className="absolute -top-2 -right-2 bg-white text-black text-[9px] font-black w-4 h-4 flex items-center justify-center rounded-full">{count}</div>
      </div>
      <span className="w-px h-5 bg-white/20" />
      <span className="text-sm font-medium text-white tracking-widest uppercase">Optimize Trip</span>
    </button>
  </div>
);

export default SmartBasketFAB;
