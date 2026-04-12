import { Loader2, ArrowDownRight } from 'lucide-react';
import SafeIcon from '../shared/SafeIcon';

const BudtenderQueryForm = ({ query, setQuery, onSubmit, loading, error }) => (
  <>
    <p className="text-zinc-400 font-serif italic mb-6">
      Describe the exact vibe, feeling, or activity you're aiming for, and I'll find the perfect match from today's local inventory.
    </p>
    <form onSubmit={onSubmit} className="relative">
      <textarea
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="e.g. 'I want to watch a sci-fi movie and eat pizza without falling asleep...'"
        className="w-full bg-white/[0.02] border border-white/10 rounded-2xl p-5 text-white font-medium focus:border-fuchsia-500/50 focus:ring-1 focus:ring-fuchsia-500/30 transition-all outline-none resize-none h-32 text-sm"
      />
      <button
        type="submit"
        disabled={loading || !query.trim()}
        className="absolute bottom-4 right-4 bg-fuchsia-600 text-white p-3 rounded-xl hover:bg-fuchsia-500 transition-all disabled:opacity-50 disabled:hover:bg-fuchsia-600 group"
      >
        {loading
          ? <SafeIcon icon={Loader2} className="w-4 h-4 animate-spin" />
          : <SafeIcon icon={ArrowDownRight} className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
        }
      </button>
    </form>
    {error && <div className="text-rose-500 text-xs mt-4">{error}</div>}
  </>
);

export default BudtenderQueryForm;
