const FreshnessBadge = ({ minutes }) => {
  let label = 'Very Fresh';
  let color = 'bg-lime-400';
  let textColor = 'text-lime-400';

  if (minutes > 720) {
    label = 'Stale'; color = 'bg-rose-500'; textColor = 'text-rose-500';
  } else if (minutes > 120) {
    label = 'Use with Care'; color = 'bg-amber-400'; textColor = 'text-amber-400';
  }

  return (
    <div className="flex items-center space-x-2 bg-white/[0.02] px-3 py-1.5 rounded-full border border-white/10 w-fit transition-all duration-500 hover:bg-white/[0.05]">
      <div className={`w-1.5 h-1.5 rounded-full ${color} ${minutes < 120 ? 'animate-pulse shadow-[0_0_10px_currentColor]' : ''}`} />
      <span className={`text-[9px] font-mono uppercase tracking-[0.2em] ${textColor}`}>{label}</span>
    </div>
  );
};

export default FreshnessBadge;
