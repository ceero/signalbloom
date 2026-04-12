import { useState } from 'react';

const BARS = [40, 45, 42, 38, 30, 32, 28, 29, 28, 28];

const PriceTrendChart = () => {
  const [period, setPeriod] = useState('30D');

  return (
    <div className="bg-[#0a0a0a] border border-white/5 rounded-[32px] p-10">
      <div className="flex justify-between items-center mb-10">
        <h3 className="text-sm font-medium text-white tracking-widest uppercase text-[10px] font-mono">Verified Price Trends</h3>
        <div className="flex space-x-1 border border-white/5 rounded-lg p-1 bg-black/50">
          {['7D', '30D'].map(t => (
            <button
              key={t}
              onClick={() => setPeriod(t)}
              className={`px-4 py-1.5 rounded-md text-[9px] uppercase tracking-widest font-medium transition-colors ${period === t ? 'bg-fuchsia-600/20 text-fuchsia-400 border border-fuchsia-500/30' : 'text-zinc-500 hover:text-white'}`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>
      <div className="h-64 flex items-end justify-between gap-3 border-b border-white/5 pb-4">
        {BARS.map((h, i) => (
          <div key={i} className="flex-1 group/bar relative">
            <div
              className={`w-full rounded-t-md transition-colors duration-1000 ${i === BARS.length - 1 ? 'bg-fuchsia-600 shadow-[0_-10px_20px_-5px_rgba(217,70,239,0.5)]' : 'bg-white/5 group-hover/bar:bg-white/20'}`}
              style={{ height: `${h * 2}px` }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default PriceTrendChart;
