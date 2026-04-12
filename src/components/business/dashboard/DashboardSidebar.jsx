import { Shield, LayoutDashboard, Map as MapIcon, Box } from 'lucide-react';
import SafeIcon from '../../shared/SafeIcon';

const TABS = [
  { id: 'overview',  name: 'Global Overview',    icon: LayoutDashboard },
  { id: 'heatmap',  name: 'Regional Heatmaps',  icon: MapIcon         },
  { id: 'inventory',name: 'Inventory Aging',     icon: Box             },
];

const DashboardSidebar = ({ activeTab, onTabChange }) => (
  <aside className="w-full lg:w-72 lg:min-h-screen border-r border-white/5 p-8 flex flex-col bg-[#0a0a0a] z-20">
    <div className="text-[9px] font-mono text-zinc-500 uppercase tracking-[0.3em] mb-12 flex items-center space-x-3">
      <SafeIcon icon={Shield} className="w-4 h-4 text-fuchsia-500" />
      <span>Console</span>
    </div>
    <nav className="flex-1 space-y-2">
      {TABS.map(item => (
        <button
          key={item.id}
          onClick={() => onTabChange(item.id)}
          className={`w-full flex items-center space-x-4 px-4 py-3 rounded-xl transition-colors font-medium text-sm ${activeTab === item.id ? 'bg-fuchsia-600/10 text-white border border-fuchsia-500/30 shadow-[0_0_15px_rgba(217,70,239,0.1)]' : 'text-zinc-500 hover:bg-white/[0.02] hover:text-zinc-300 border border-transparent'}`}
        >
          <SafeIcon icon={item.icon} className={`w-4 h-4 ${activeTab === item.id ? 'text-fuchsia-500' : ''}`} />
          <span className="tracking-tight">{item.name}</span>
        </button>
      ))}
    </nav>
  </aside>
);

export default DashboardSidebar;
