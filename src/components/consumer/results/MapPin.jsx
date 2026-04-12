const MapPin = ({ dispensary, isHighlighted, onMouseEnter, onMouseLeave }) => {
  const hasHotDeal = dispensary.products.some(p => p.priceDrop > 5);
  const bgGlow = hasHotDeal ? 'bg-fuchsia-500' : 'bg-cyan-400';
  const colorDot = hasHotDeal ? 'bg-fuchsia-500' : 'bg-cyan-400';

  return (
    <div
      className="absolute group/pin z-20"
      style={{ left: `${dispensary.mapX}%`, top: `${dispensary.mapY}%`, transform: 'translate(-50%, -50%)' }}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div className="relative flex items-center justify-center cursor-pointer w-10 h-10">
        <div className={`absolute inset-0 rounded-full transition-all duration-500 blur-md ${bgGlow} ${isHighlighted ? 'opacity-60 scale-150' : 'opacity-20 group-hover/pin:opacity-50'}`} />
        <div className={`w-3 h-3 rounded-full border border-black relative z-10 transition-transform duration-300 flex items-center justify-center ${colorDot} ${isHighlighted ? 'scale-150 shadow-[0_0_20px_currentColor]' : 'group-hover/pin:bg-white group-hover/pin:scale-125'}`}>
          <div className="w-1 h-1 bg-black rounded-full opacity-50" />
        </div>
      </div>
    </div>
  );
};

export default MapPin;
