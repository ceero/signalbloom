import { MOCK_PRODUCTS } from '../../../data/products';

const LiveDealRadar = ({ onProductClick }) => {
  const doubled = [...MOCK_PRODUCTS, ...MOCK_PRODUCTS];

  return (
    <div className="mb-40 relative">
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-32 h-full bg-gradient-to-r from-[#050505] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-32 h-full bg-gradient-to-l from-[#050505] to-transparent z-10 pointer-events-none" />

      <div className="flex items-center space-x-4 text-fuchsia-500 mb-8 px-4 md:px-0 justify-center lg:justify-start">
        <div className="w-1.5 h-1.5 bg-fuchsia-500 rounded-full animate-pulse-fast shadow-[0_0_10px_rgba(217,70,239,0.8)]" />
        <span className="font-mono uppercase text-[9px] tracking-[0.2em]">Live Deal Radar</span>
      </div>

      <div className="flex space-x-16 animate-marquee whitespace-nowrap items-center border-y border-white/5 py-8 bg-white/[0.01]">
        {doubled.map((p, i) => (
          <div
            key={i}
            className="flex items-center space-x-6 cursor-pointer opacity-50 hover:opacity-100 transition-opacity duration-500 ease-out"
            onClick={() => onProductClick(p)}
          >
            <span className="text-white font-medium text-xl tracking-tighter">{p.name}</span>
            <span className="px-3 py-1 bg-cyan-400/10 border border-cyan-400/20 text-cyan-400 text-[9px] font-medium rounded-full tracking-[0.2em] uppercase">↓ ${p.priceDrop} OFF</span>
            <span className="text-zinc-600 text-sm font-serif italic hidden sm:inline-block">{p.dispensary}</span>
            <span className="text-zinc-800 font-light mx-4 text-xl">/</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LiveDealRadar;
