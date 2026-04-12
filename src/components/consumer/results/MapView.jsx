import { Crosshair } from 'lucide-react';
import SafeIcon from '../../shared/SafeIcon';
import MapPin from './MapPin';

const MapView = ({ dispensaries, hoveredDispensary, onPinEnter, onPinLeave }) => (
  <div className="hidden lg:flex lg:w-7/12 h-full rounded-[40px] border border-white/10 bg-[#020202] overflow-hidden relative shadow-2xl items-center justify-center">
    <div
      className="absolute inset-0 opacity-20"
      style={{
        backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
        backgroundSize: '40px 40px',
        backgroundPosition: 'center center',
      }}
    />
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-20">
      <SafeIcon icon={Crosshair} className="w-96 h-96 text-white stroke-[0.5]" />
    </div>
    <div
      className="absolute top-1/2 left-1/2 w-[150%] aspect-square -translate-x-1/2 -translate-y-1/2 animate-radar-spin z-0 rounded-full opacity-40 pointer-events-none"
      style={{ background: 'conic-gradient(from 0deg, transparent 0%, transparent 80%, rgba(217,70,239,0.3) 100%)' }}
    />
    <div className="relative w-full max-w-2xl h-full mx-auto">
      {dispensaries.map(disp => (
        <MapPin
          key={disp.id}
          dispensary={disp}
          isHighlighted={hoveredDispensary === disp.name}
          onMouseEnter={() => onPinEnter(disp.name)}
          onMouseLeave={onPinLeave}
        />
      ))}
    </div>
  </div>
);

export default MapView;
