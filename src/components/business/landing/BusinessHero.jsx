import { Shield, ArrowRight, LineChart, Database, Clock, TrendingUp } from 'lucide-react';
import SafeIcon from '../../shared/SafeIcon';

const BusinessHero = ({ onGoToDashboard }) => (
  <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-20 mb-48 animate-fade-in-up relative z-10">
    <div className="lg:w-1/2 relative z-10">
      <div className="inline-flex items-center space-x-3 px-4 py-2 bg-white/[0.02] border border-white/5 rounded-full mb-10 backdrop-blur-md">
        <SafeIcon icon={Shield} className="w-4 h-4 text-fuchsia-500" />
        <span className="text-[9px] font-mono text-zinc-400 uppercase tracking-[0.2em]">B2B Intelligence Layer</span>
      </div>
      <h1 className="text-[12vw] md:text-[120px] font-medium text-white mb-8 tracking-tighter leading-[0.85]">
        Market <br />
        <span className="font-serif italic text-zinc-500 font-light tracking-normal pr-4">Clarity.</span>
      </h1>
      <p className="text-xl md:text-2xl text-zinc-400 mb-12 leading-relaxed font-medium max-w-lg">
        Professional price indexing and regional trends for the elite cannabis industry.
      </p>
      <button
        onClick={onGoToDashboard}
        className="bg-fuchsia-600 text-white font-medium px-10 py-4 rounded-full hover:bg-fuchsia-500 transition-colors duration-500 text-sm uppercase tracking-[0.1em] active:scale-95 flex items-center group shadow-[0_0_20px_rgba(217,70,239,0.3)] hover:shadow-[0_0_35px_rgba(217,70,239,0.5)]"
      >
        <span>Enter Console</span>
        <SafeIcon icon={ArrowRight} className="ml-4 w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </button>
    </div>

    <div className="lg:w-1/2 w-full relative animate-fade-in-up delay-200">
      <div className="bg-[#0a0a0a] border border-white/10 rounded-[3rem] p-12 relative overflow-hidden group hover:border-fuchsia-500/30 transition-colors duration-700 shadow-2xl">
        <div className="absolute top-0 right-0 p-10 opacity-5 pointer-events-none">
          <SafeIcon icon={LineChart} className="w-64 h-64 text-fuchsia-500" />
        </div>
        <div className="flex justify-between items-center mb-16 relative z-10">
          <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-[0.3em]">Live Global Index</span>
          <div className="text-lime-400 font-mono text-[9px] bg-lime-400/10 px-3 py-1.5 rounded-full uppercase flex items-center tracking-widest border border-lime-400/20">
            <SafeIcon icon={TrendingUp} className="w-3 h-3 mr-2" /> +2.4% WoW
          </div>
        </div>
        <div className="text-[9px] font-mono text-zinc-600 uppercase tracking-[0.2em] mb-4 relative z-10">The National Baseline</div>
        <div className="text-7xl md:text-[100px] font-medium text-white mb-16 tracking-tighter relative z-10 leading-none font-serif">$28.00</div>
        <div className="space-y-3 relative z-10">
          <div className="p-5 bg-white/[0.02] rounded-2xl flex items-center justify-between">
            <div className="flex items-center space-x-4 text-zinc-400 font-medium text-sm">
              <SafeIcon icon={Database} className="w-4 h-4 text-cyan-400" /><span>Menus Crawled</span>
            </div>
            <span className="font-mono text-white text-lg tracking-tighter">13,428</span>
          </div>
          <div className="p-5 bg-white/[0.02] rounded-2xl flex items-center justify-between">
            <div className="flex items-center space-x-4 text-zinc-400 font-medium text-sm">
              <SafeIcon icon={Clock} className="w-4 h-4 text-fuchsia-500" /><span>Last Engine Pulse</span>
            </div>
            <span className="font-mono text-fuchsia-500 text-lg tracking-tighter">22s ago</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default BusinessHero;
