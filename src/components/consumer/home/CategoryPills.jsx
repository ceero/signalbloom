import { CATEGORIES } from '../../../data/categories';

const CategoryPills = ({ onCategoryClick }) => (
  <div className="flex flex-nowrap lg:flex-wrap justify-start lg:justify-center gap-3 mt-16 overflow-x-auto no-scrollbar pb-4 -mx-4 px-4 lg:mx-0 lg:px-0">
    {CATEGORIES.map(cat => (
      <button
        key={cat.id}
        onClick={() => onCategoryClick(cat.id)}
        className="flex items-center space-x-2.5 px-5 py-3 rounded-full border border-white/5 bg-white/[0.01] text-zinc-400 font-medium whitespace-nowrap hover:bg-white/[0.05] hover:text-white hover:border-fuchsia-500/30 transition-all duration-300 hover:-translate-y-0.5"
      >
        <span className="text-xl opacity-70">{cat.icon}</span>
        <span className="text-[9px] font-mono uppercase tracking-[0.2em]">{cat.name}</span>
      </button>
    ))}
  </div>
);

export default CategoryPills;
