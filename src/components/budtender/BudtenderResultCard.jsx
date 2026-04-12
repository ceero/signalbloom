import { ArrowRight } from 'lucide-react';
import SafeIcon from '../shared/SafeIcon';

const BudtenderResultCard = ({ result, onProductClick, onStartOver }) => (
  <div className="animate-in slide-in-from-bottom-4 duration-500">
    <div className="bg-white/[0.02] border border-white/5 p-6 rounded-2xl mb-6">
      <p className="text-zinc-300 font-serif italic leading-relaxed">"{result.explanation}"</p>
    </div>
    <div
      onClick={onProductClick}
      className="bg-[#050505] border border-fuchsia-500/30 hover:border-fuchsia-500 rounded-2xl p-6 flex items-center justify-between cursor-pointer group transition-colors shadow-[0_0_20px_rgba(217,70,239,0.1)]"
    >
      <div>
        <div className="text-[9px] font-mono text-fuchsia-500 uppercase tracking-widest mb-1">Perfect Match</div>
        <h4 className="text-2xl font-medium text-white tracking-tight mb-1">{result.product.name}</h4>
        <div className="text-xs text-zinc-500">{result.product.type} • {result.product.brand}</div>
      </div>
      <div className="text-right">
        <div className="text-xl font-medium text-white mb-2">${result.product.price.toFixed(2)}</div>
        <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-fuchsia-600 group-hover:border-fuchsia-500 transition-all ml-auto">
          <SafeIcon icon={ArrowRight} className="w-4 h-4 text-zinc-500 group-hover:text-white" />
        </div>
      </div>
    </div>
    <button
      onClick={onStartOver}
      className="mt-6 text-[10px] font-mono text-zinc-500 uppercase tracking-widest hover:text-white transition-colors"
    >
      Start Over
    </button>
  </div>
);

export default BudtenderResultCard;
