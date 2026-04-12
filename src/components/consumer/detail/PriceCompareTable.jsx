import { DISPENSARIES } from '../../../data/dispensaries';

const PriceCompareTable = ({ basePrice, onDispensaryClick }) => (
  <div className="border-t border-white/10 pt-12">
    <h3 className="text-xl font-medium text-white tracking-tighter mb-8">Compare Nearby Prices</h3>
    <div className="overflow-x-auto no-scrollbar border border-white/10 rounded-3xl bg-white/[0.01]">
      <table className="w-full text-left min-w-[500px]">
        <thead>
          <tr className="text-[9px] font-mono text-zinc-600 uppercase tracking-[0.2em] border-b border-white/10">
            <th className="px-6 py-5">Dispensary</th>
            <th className="px-6 py-5 text-right">Price</th>
          </tr>
        </thead>
        <tbody>
          {DISPENSARIES.map((d, i) => (
            <tr
              key={i}
              className="border-b border-white/5 hover:bg-white/[0.03] transition-colors cursor-pointer group"
              onClick={() => onDispensaryClick(d)}
            >
              <td className="px-6 py-6">
                <div className="text-zinc-200 font-medium text-base group-hover:text-cyan-400 transition-colors tracking-tight">{d.name}</div>
                <div className="text-[9px] text-zinc-500 font-mono tracking-[0.2em] uppercase mt-2 group-hover:text-zinc-300 transition-colors">View Menu →</div>
              </td>
              <td className="px-6 py-6 text-right font-medium text-white text-xl group-hover:text-cyan-400 transition-colors tracking-tighter">
                ${(basePrice + i * 2).toFixed(2)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

export default PriceCompareTable;
