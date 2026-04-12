import { Database, CheckCircle, MapPin, GitMerge, ArrowRight } from 'lucide-react';
import SafeIcon from '../shared/SafeIcon';

const BasketOptimizeResults = ({ isCalculating, totalPrice, potentialSavings }) => {
  if (isCalculating) {
    return (
      <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#0a0a0a] z-10 animate-in fade-in duration-500">
        <div className="w-16 h-16 relative flex items-center justify-center mb-6">
          <div className="absolute inset-0 border-2 border-fuchsia-500/20 border-t-fuchsia-500 rounded-full animate-spin" />
          <SafeIcon icon={Database} className="w-6 h-6 text-fuchsia-500 animate-pulse" />
        </div>
        <div className="text-lg font-medium text-white tracking-tighter mb-2">Analyzing Local Markets</div>
        <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest text-center max-w-xs">
          Cross-referencing 14 dispensaries within 10 miles to find your optimal purchase route.
        </div>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="inline-flex items-center space-x-2 px-3 py-1 bg-lime-400/10 border border-lime-400/20 rounded-full mb-8">
        <SafeIcon icon={CheckCircle} className="w-3 h-3 text-lime-400" />
        <span className="text-[9px] font-mono text-lime-400 uppercase tracking-widest">Analysis Complete</span>
      </div>

      {/* Option A */}
      <div className="mb-10">
        <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-4">Option A: Ultimate Convenience</div>
        <div className="bg-white/[0.03] border border-white/10 rounded-3xl p-8 hover:border-white/20 transition-colors">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h3 className="text-2xl font-medium text-white tracking-tighter mb-1">Single Stop Route</h3>
              <p className="text-sm font-serif italic text-zinc-400">All items available at Green Leaf Dispensary.</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-medium text-white tracking-tighter">${totalPrice.toFixed(2)}</div>
              <div className="text-[10px] font-mono text-emerald-500 uppercase mt-1 tracking-widest">Save ${(potentialSavings * 0.8).toFixed(2)} vs Avg</div>
            </div>
          </div>
          <div className="flex items-center space-x-4 pt-6 border-t border-white/10">
            <SafeIcon icon={MapPin} className="w-5 h-5 text-zinc-500" />
            <span className="text-sm font-medium text-zinc-300">0.8 mi total drive</span>
            <span className="w-px h-4 bg-white/10 mx-2" />
            <button className="text-xs font-medium text-white hover:text-emerald-400 transition-colors uppercase tracking-[0.1em] flex items-center">
              Start Order <SafeIcon icon={ArrowRight} className="w-4 h-4 ml-2" />
            </button>
          </div>
        </div>
      </div>

      {/* Option B */}
      <div>
        <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mb-4">Option B: Maximum Margin</div>
        <div className="bg-gradient-to-br from-fuchsia-600/10 to-transparent border border-fuchsia-500/30 rounded-3xl p-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 px-4 py-1.5 bg-fuchsia-600 text-white text-[9px] font-black uppercase tracking-widest rounded-bl-xl shadow-[0_0_15px_rgba(217,70,239,0.5)]">Recommended</div>
          <div className="flex justify-between items-start mb-6">
            <div>
              <h3 className="text-2xl font-medium text-white tracking-tighter mb-1">The Split Trip</h3>
              <p className="text-sm font-serif italic text-fuchsia-200">Green Leaf (2 items) + Terrapin (1 item).</p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-medium text-white tracking-tighter">${(totalPrice - 8.50).toFixed(2)}</div>
              <div className="text-[10px] font-mono text-fuchsia-400 uppercase mt-1 tracking-widest">Save ${(potentialSavings + 8.50).toFixed(2)} vs Avg</div>
            </div>
          </div>
          <div className="flex items-center space-x-4 pt-6 border-t border-fuchsia-500/20">
            <SafeIcon icon={GitMerge} className="w-5 h-5 text-fuchsia-500" />
            <span className="text-sm font-medium text-zinc-300">3.4 mi total drive</span>
            <span className="w-px h-4 bg-white/10 mx-2" />
            <button className="text-xs font-medium text-white hover:text-fuchsia-400 transition-colors uppercase tracking-[0.1em] flex items-center">
              View Split Route <SafeIcon icon={ArrowRight} className="w-4 h-4 ml-2" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BasketOptimizeResults;
