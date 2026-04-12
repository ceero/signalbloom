import { Database, Layers, BarChart } from 'lucide-react';
import SafeIcon from '../../shared/SafeIcon';

const STEPS = [
  { id: '01', title: 'Ingest',  icon: Database, desc: 'Direct ingestion from thousands of POS systems. Pure API access. No unreliable scrapers.' },
  { id: '02', title: 'Distill', icon: Layers,   desc: 'Proprietary AI cleans, maps, and categorizes every SKU with surgical precision.' },
  { id: '03', title: 'Deliver', icon: BarChart,  desc: 'Real-time dashboards and predictive alerts delivered to your team instantly.' },
];

const ClarityFlow = () => (
  <div className="grid lg:grid-cols-12 gap-12 lg:gap-24 items-start border-t border-white/5 pt-32 mb-40 relative z-10">
    <div className="lg:col-span-5 lg:sticky top-40 z-10">
      <div className="inline-flex items-center space-x-3 mb-10">
        <div className="w-1.5 h-1.5 bg-fuchsia-500 rounded-full shadow-[0_0_8px_rgba(217,70,239,0.8)]" />
        <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-[0.3em]">The Methodology</span>
      </div>
      <h2 className="text-5xl lg:text-7xl font-medium tracking-tighter text-white mb-8 leading-[0.9]">
        The <span className="italic font-serif text-zinc-500 font-light">Clarity</span> <br />Flow.
      </h2>
      <p className="text-zinc-400 text-lg leading-relaxed max-w-sm font-serif italic">
        We replace guesswork with granular, verified data straight from the source.
      </p>
    </div>

    <div className="lg:col-span-7 space-y-12 md:space-y-16">
      {STEPS.map((step, idx) => (
        <div
          key={step.id}
          className={`bg-[#0a0a0a] border border-white/5 p-10 md:p-16 rounded-[3rem] relative overflow-hidden group transition-colors duration-700 hover:bg-white/[0.02] hover:border-fuchsia-500/20 ${idx === 1 ? 'lg:ml-16' : idx === 2 ? 'lg:ml-32' : ''}`}
        >
          <div className="absolute -top-6 -right-6 text-[160px] font-medium text-white/[0.02] group-hover:text-fuchsia-500/[0.05] transition-colors duration-1000 select-none tracking-tighter leading-none font-serif italic">
            {step.id}
          </div>
          <div className="relative z-10">
            <div className="flex items-center space-x-6 mb-8 group-hover:translate-x-2 transition-transform duration-500 ease-awwwards">
              <div className="p-3 bg-white/[0.02] border border-white/5 rounded-xl group-hover:border-fuchsia-500/40 transition-colors duration-500">
                <SafeIcon icon={step.icon} className="w-5 h-5 text-white group-hover:text-fuchsia-500 transition-colors" />
              </div>
              <h3 className="text-3xl font-medium text-white tracking-tighter">{step.title}</h3>
            </div>
            <p className="text-zinc-400 leading-relaxed font-medium text-lg max-w-md group-hover:text-zinc-300 transition-colors">
              {step.desc}
            </p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default ClarityFlow;
