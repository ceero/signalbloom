import { Lock } from 'lucide-react';
import SafeIcon from '../../shared/SafeIcon';

const ExportGate = () => (
  <div className="bg-[#0a0a0a] border border-white/5 rounded-[32px] p-8 flex flex-col justify-center items-center text-center">
    <SafeIcon icon={Lock} className="w-8 h-8 text-zinc-700 mb-4" />
    <h3 className="text-lg font-medium text-white mb-2">Export Data Features</h3>
    <p className="text-sm text-zinc-500 mb-6 max-w-sm">Upgrade to Enterprise to unlock raw data exports for Snowflake or BigQuery.</p>
    <button className="px-6 py-2 border border-white/10 rounded-full text-[10px] font-mono uppercase tracking-widest text-white hover:bg-white/5 transition-colors">
      Upgrade Plan
    </button>
  </div>
);

export default ExportGate;
