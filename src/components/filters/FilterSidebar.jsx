import FilterSidebarContent from './FilterSidebarContent';

const FilterSidebar = ({ filters, setFilters }) => (
  <aside className="hidden lg:block lg:col-span-3 sticky top-32 self-start">
    <FilterSidebarContent filters={filters} setFilters={setFilters} onClose={() => {}} />
  </aside>
);

export default FilterSidebar;
