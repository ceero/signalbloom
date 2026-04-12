const OPTIONS = [
  { label: '< 2 hrs',  val: 120   },
  { label: '< 6 hrs',  val: 360   },
  { label: '< 24 hrs', val: 1440  },
  { label: 'Any',      val: 99999 },
];

const FreshnessFilter = ({ value, onChange }) => (
  <div className="pt-8 border-t border-white/10 lg:border-0 lg:pt-0">
    <h4 className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest mb-6">Data Freshness</h4>
    <div className="grid grid-cols-2 gap-3">
      {OPTIONS.map(f => (
        <button
          key={f.val}
          onClick={() => onChange(f.val)}
          className={`px-4 py-3 rounded-xl text-[10px] font-medium border transition-all duration-300 ${value === f.val ? 'bg-fuchsia-600 border-fuchsia-500 text-white shadow-[0_0_15px_rgba(217,70,239,0.3)]' : 'bg-transparent border-white/10 text-zinc-400 hover:border-white/30 hover:text-white'}`}
        >
          {f.label}
        </button>
      ))}
    </div>
  </div>
);

export default FreshnessFilter;
