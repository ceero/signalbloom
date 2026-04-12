import { useState } from 'react';
import DashboardSidebar from '../components/business/dashboard/DashboardSidebar';
import DashboardHeader from '../components/business/dashboard/DashboardHeader';
import AIExecutiveBrief from '../components/business/dashboard/AIExecutiveBrief';
import OverviewKPIGrid from '../components/business/dashboard/OverviewKPIGrid';
import PriceTrendChart from '../components/business/dashboard/PriceTrendChart';
import HeatmapCanvas from '../components/business/dashboard/HeatmapCanvas';
import AnomaliesFeed from '../components/business/dashboard/AnomaliesFeed';
import ExportGate from '../components/business/dashboard/ExportGate';

const BusinessDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="min-h-screen bg-[#000] flex flex-col lg:flex-row animate-in fade-in duration-700 relative">
      <DashboardSidebar activeTab={activeTab} onTabChange={setActiveTab} />

      <main className="flex-1 p-8 lg:p-12 overflow-y-auto max-h-screen custom-scrollbar relative z-10">
        <DashboardHeader activeTab={activeTab} />

        {activeTab === 'overview' && (
          <div className="animate-in fade-in duration-700">
            <AIExecutiveBrief />
            <OverviewKPIGrid />
            <PriceTrendChart />
          </div>
        )}

        {activeTab === 'heatmap' && (
          <div className="animate-in fade-in duration-700">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-xl font-medium text-white">Geospatial Volatility Engine</h2>
              <div className="flex space-x-2 bg-white/[0.02] p-1 rounded-xl border border-white/5">
                {['Price', 'Supply', 'Demand'].map(t => (
                  <button key={t} className={`px-4 py-2 rounded-lg text-[9px] uppercase tracking-widest font-medium transition-all ${t === 'Price' ? 'bg-white/10 text-white' : 'text-zinc-500 hover:text-white'}`}>{t}</button>
                ))}
              </div>
            </div>
            <HeatmapCanvas />
            <div className="grid lg:grid-cols-2 gap-8">
              <AnomaliesFeed />
              <ExportGate />
            </div>
          </div>
        )}

        {activeTab === 'inventory' && (
          <div className="animate-in fade-in duration-700 text-center py-32">
            <p className="text-zinc-500 font-serif italic text-lg">Inventory aging view coming soon.</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default BusinessDashboard;
