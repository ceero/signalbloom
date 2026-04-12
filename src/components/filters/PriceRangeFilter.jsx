const PriceRangeFilter = ({ maxPrice, onChange }) => (
  <div>
    <h4 className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest mb-6">Price Range</h4>
    <input
      type="range" min="0" max="100" value={maxPrice}
      onChange={(e) => onChange(e.target.value)}
      className="w-full accent-fuchsia-500 h-[2px] bg-white/10 rounded-lg appearance-none cursor-pointer"
    />
    <div className="flex justify-between mt-4 text-xs font-mono text-zinc-500">
      <span>$0</span>
      <span className="text-cyan-400">Up to ${maxPrice}</span>
    </div>
  </div>
);

export default PriceRangeFilter;
