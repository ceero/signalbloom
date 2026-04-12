const SORTS = [
  { key: 'price',    label: 'Best Price'    },
  { key: 'distance', label: 'Closest'       },
  { key: 'deal',     label: 'Biggest Deal'  },
];

const SortBar = ({ sortBy, setSortBy }) => (
  <div className="flex bg-white/[0.02] border border-white/5 rounded-xl p-1 shrink-0">
    {SORTS.map(s => (
      <button
        key={s.key}
        onClick={() => setSortBy(s.key)}
        className={`px-5 py-2.5 rounded-lg text-[10px] font-medium transition-all whitespace-nowrap ${sortBy === s.key ? 'bg-fuchsia-600 text-white shadow-[0_0_15px_rgba(217,70,239,0.3)]' : 'text-zinc-500 hover:text-white'}`}
      >
        {s.label}
      </button>
    ))}
  </div>
);

export default SortBar;
