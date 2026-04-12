const STATS = [
  { val: '$8.40', label: 'Avg. Savings',     sub: 'Per transaction' },
  { val: '47',    label: 'Active Deals',     sub: 'In your market' },
  { val: '94%',   label: 'Freshness',        sub: 'Updated <15m' },
  { val: '2.8k',  label: 'Items Tracked',   sub: 'Verified menu catalog' },
];

const StatGrid = ({ location }) => (
  <div className="bg-white/5 grid grid-cols-2 lg:grid-cols-4 gap-px mb-40 border-y border-white/5 relative z-10">
    {STATS.map((stat, i) => (
      <div key={i} className="bg-[#050505] p-10 md:p-14 group flex flex-col justify-center items-center text-center lg:items-start lg:text-left transition-colors duration-700 hover:bg-white/[0.02]">
        <div className="text-4xl md:text-5xl font-medium text-white mb-4 tracking-tighter group-hover:text-cyan-400 transition-colors duration-500 font-serif">
          {stat.val}
        </div>
        <div className="text-[9px] font-mono text-zinc-500 uppercase tracking-[0.2em] mb-2">{stat.label}</div>
        <div className="text-xs font-serif italic text-zinc-600">
          {i === 1 ? `In ${location}` : stat.sub}
        </div>
      </div>
    ))}
  </div>
);

export default StatGrid;
