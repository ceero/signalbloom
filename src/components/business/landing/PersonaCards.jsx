import { Store, Target, CheckCircle } from 'lucide-react';
import SafeIcon from '../../shared/SafeIcon';

const PERSONAS = [
  {
    title: 'For Retailers',
    icon: Store,
    color: 'fuchsia',
    text: 'Monitor neighborhood competition in real-time. Optimize your dynamic pricing to protect margins.',
    features: ['Price Ladder Alerts', 'Local Market Share', 'Inventory Velocity'],
  },
  {
    title: 'For Brands',
    icon: Target,
    color: 'cyan',
    text: 'Track product placement and price compliance across every dispensary. Identify white space in underserved markets.',
    features: ['SKU Performance', 'Demand Forecasting', 'Brand Presence'],
  },
];

const PersonaCards = () => (
  <div className="grid md:grid-cols-2 gap-8 mb-48 relative z-10">
    {PERSONAS.map((p, i) => (
      <div key={i} className="bg-white/[0.01] border border-white/5 p-12 md:p-16 rounded-[3rem] hover:bg-white/[0.03] transition-colors duration-700 group">
        <div className={`w-12 h-12 rounded-2xl bg-white/[0.02] border flex items-center justify-center mb-10 shadow-lg ${p.color === 'fuchsia' ? 'border-fuchsia-500/30 text-fuchsia-500 shadow-fuchsia-500/20' : 'border-cyan-400/30 text-cyan-400 shadow-cyan-400/20'}`}>
          <SafeIcon icon={p.icon} className="w-5 h-5" />
        </div>
        <h3 className="text-3xl font-medium text-white mb-6 tracking-tighter">{p.title}</h3>
        <p className="text-zinc-400 font-medium leading-relaxed mb-12 text-lg font-serif italic">{p.text}</p>
        <div className="space-y-4">
          {p.features.map((f, j) => (
            <div key={j} className="flex items-center space-x-4 text-sm font-medium text-zinc-300">
              <SafeIcon icon={CheckCircle} className={`w-4 h-4 ${p.color === 'fuchsia' ? 'text-fuchsia-500' : 'text-cyan-400'}`} />
              <span className="tracking-tight">{f}</span>
            </div>
          ))}
        </div>
      </div>
    ))}
  </div>
);

export default PersonaCards;
