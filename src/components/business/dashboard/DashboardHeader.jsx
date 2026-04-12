const TITLES = {
  overview:  'Dashboard.',
  heatmap:   'Regional Heatmaps.',
  inventory: 'Inventory.',
};

const DashboardHeader = ({ activeTab }) => (
  <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12 relative z-10 border-b border-white/5 pb-8">
    <div>
      <h1 className="text-3xl font-medium text-white tracking-tighter mb-2">
        {TITLES[activeTab] || 'Dashboard.'}
      </h1>
      <p className="text-zinc-500 font-mono uppercase tracking-[0.2em] text-[9px]">Live Market Discovery Pulse</p>
    </div>
    <div className="flex items-center space-x-4">
      <div className="flex items-center space-x-3 px-4 py-2 bg-white/[0.02] rounded-full border border-white/5">
        <div className="w-1.5 h-1.5 rounded-full bg-lime-400 animate-pulse shadow-[0_0_8px_rgba(163,230,53,0.8)]" />
        <span className="text-[9px] font-mono text-zinc-400 uppercase tracking-[0.2em]">Engine Active</span>
      </div>
    </div>
  </div>
);

export default DashboardHeader;
