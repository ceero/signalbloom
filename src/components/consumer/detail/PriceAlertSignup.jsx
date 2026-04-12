import { useState } from 'react';
import { Bell, Check } from 'lucide-react';
import SafeIcon from '../../shared/SafeIcon';

const PriceAlertSignup = ({ productName }) => {
  const [email, setEmail] = useState('');
  const [targetPrice, setTargetPrice] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email && targetPrice) setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="bg-lime-400/5 border border-lime-400/20 p-10 rounded-[32px] text-center animate-in zoom-in-95 duration-500">
        <div className="w-12 h-12 bg-lime-400 rounded-full flex items-center justify-center mx-auto mb-6 shadow-[0_0_25px_rgba(163,230,53,0.4)]">
          <SafeIcon icon={Check} className="w-6 h-6 text-black" />
        </div>
        <h3 className="text-white font-medium text-xl mb-3 tracking-tight">Alert Activated</h3>
        <p className="text-zinc-400 text-sm leading-relaxed max-w-xs mx-auto font-serif italic">
          We will notify you the moment {productName} reaches ${targetPrice} or lower.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white/[0.02] border border-white/5 p-8 md:p-10 rounded-[32px] relative overflow-hidden group hover:border-fuchsia-500/20 transition-colors duration-700">
      <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
        <SafeIcon icon={Bell} className="w-32 h-32 text-white" />
      </div>
      <div className="flex items-center space-x-3 text-fuchsia-500 mb-8 relative z-10">
        <SafeIcon icon={Bell} className="w-4 h-4" />
        <h3 className="text-white font-mono uppercase tracking-[0.2em] text-[9px]">Get Notified</h3>
      </div>
      <p className="text-zinc-400 text-sm mb-8 leading-relaxed font-serif italic pr-8 relative z-10">
        Set a target price and we'll email you the moment {productName} hits it anywhere.
      </p>
      <form onSubmit={handleSubmit} className="space-y-5 relative z-10">
        <div>
          <label className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest mb-2 block">Target Price</label>
          <div className="relative">
            <span className="absolute left-5 top-1/2 -translate-y-1/2 text-zinc-500 font-medium">$</span>
            <input
              type="number" placeholder="0.00"
              className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl py-3.5 pl-10 pr-4 text-white font-medium focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/50 transition-all outline-none"
              value={targetPrice} onChange={(e) => setTargetPrice(e.target.value)} required
            />
          </div>
        </div>
        <div>
          <label className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest mb-2 block">Email Address</label>
          <input
            type="email" placeholder="name@email.com"
            className="w-full bg-[#0a0a0a] border border-white/10 rounded-xl py-3.5 px-5 text-white font-medium focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/50 transition-all outline-none"
            value={email} onChange={(e) => setEmail(e.target.value)} required
          />
        </div>
        <button
          type="submit"
          className="w-full bg-fuchsia-600 text-white font-medium py-4 rounded-xl text-xs uppercase tracking-widest hover:bg-fuchsia-500 transition-all active:scale-95 mt-4 shadow-[0_0_20px_rgba(217,70,239,0.3)] hover:shadow-[0_0_30px_rgba(217,70,239,0.5)]"
        >
          Set Price Alert
        </button>
      </form>
    </div>
  );
};

export default PriceAlertSignup;
