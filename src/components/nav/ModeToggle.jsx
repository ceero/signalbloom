const ModeToggle = ({ mode, onModeChange }) => (
  <div className="flex items-center bg-white/[0.02] backdrop-blur-md rounded-full p-1.5 border border-white/5">
    <button
      onClick={() => onModeChange('consumer')}
      className={`px-5 md:px-6 py-2.5 rounded-full text-[9px] font-mono transition-colors uppercase tracking-[0.2em] ${mode === 'consumer' ? 'bg-white text-black shadow-md' : 'text-zinc-500 hover:text-white'}`}
    >
      Consumers
    </button>
    <button
      onClick={() => onModeChange('business')}
      className={`px-5 md:px-6 py-2.5 rounded-full text-[9px] font-mono transition-colors uppercase tracking-[0.2em] ${mode === 'business' ? 'bg-white text-black shadow-md' : 'text-zinc-500 hover:text-white'}`}
    >
      Intelligence
    </button>
  </div>
);

export default ModeToggle;
