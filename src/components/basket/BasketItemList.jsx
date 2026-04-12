const BasketItemList = ({ basket, onRemove, totalPrice }) => (
  <div className="lg:w-5/12 border-b lg:border-b-0 lg:border-r border-white/5 p-8 overflow-y-auto custom-scrollbar bg-white/[0.01]">
    <div className="flex justify-between items-center mb-6">
      <h3 className="text-xs font-mono text-zinc-500 uppercase tracking-widest">Your Items ({basket.length})</h3>
      <span className="text-xs font-medium text-white">${totalPrice.toFixed(2)}</span>
    </div>
    <div className="space-y-4">
      {basket.map(item => (
        <div key={item.id} className="flex justify-between items-start p-4 bg-white/[0.02] border border-white/5 rounded-2xl relative group">
          <div>
            <div className="text-sm font-medium text-white mb-1 tracking-tight">{item.name}</div>
            <div className="text-[10px] font-mono text-zinc-500">{item.dispensary}</div>
          </div>
          <div className="text-right">
            <div className="text-sm font-medium text-white">${item.price.toFixed(2)}</div>
            <button
              onClick={() => onRemove(item.id)}
              className="text-[9px] font-mono text-rose-500 uppercase mt-1 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              Remove
            </button>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default BasketItemList;
