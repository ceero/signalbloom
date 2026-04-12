import { Zap } from 'lucide-react';
import SafeIcon from '../shared/SafeIcon';
import ModeToggle from './ModeToggle';

const Navbar = ({ isScrolled, mode, onLogoClick, onModeChange }) => (
  <nav className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-500 ${isScrolled ? 'bg-[#050505]/80 backdrop-blur-2xl border-b border-white/5 py-4' : 'bg-transparent py-6 md:py-8'}`}>
    <div className="max-w-7xl mx-auto px-4 md:px-6 flex justify-between items-center">
      <div className="flex items-center space-x-6 md:space-x-12">
        <div
          className="text-xl md:text-2xl font-medium tracking-tighter cursor-pointer flex items-center group"
          onClick={onLogoClick}
        >
          <div className="w-8 h-8 bg-white rounded-full mr-3 flex items-center justify-center transition-transform duration-500 group-hover:scale-90 shadow-[0_0_15px_rgba(255,255,255,0.2)]">
            <SafeIcon icon={Zap} className="w-4 h-4 text-black fill-current" />
          </div>
          <span className="hidden xs:inline text-white tracking-tight">
            {mode === 'consumer' ? 'Sproutz' : 'Budcheck'}
          </span>
        </div>
        <ModeToggle mode={mode} onModeChange={onModeChange} />
      </div>
    </div>
  </nav>
);

export default Navbar;
