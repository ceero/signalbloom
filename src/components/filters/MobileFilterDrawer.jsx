import FilterSidebarContent from './FilterSidebarContent';

const MobileFilterDrawer = ({ isOpen, onClose, filters, setFilters }) => (
  <div className={`fixed inset-0 z-[200] lg:hidden transition-all duration-500 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
    <div className="absolute inset-0 bg-black/90 backdrop-blur-xl" onClick={onClose} />
    <div className={`absolute bottom-0 left-0 right-0 bg-[#0a0a0a] border-t border-white/10 rounded-t-[40px] max-h-[90vh] overflow-y-auto transition-transform duration-500 ease-out custom-scrollbar ${isOpen ? 'translate-y-0' : 'translate-y-full'}`}>
      <FilterSidebarContent filters={filters} setFilters={setFilters} onClose={onClose} />
    </div>
  </div>
);

export default MobileFilterDrawer;
