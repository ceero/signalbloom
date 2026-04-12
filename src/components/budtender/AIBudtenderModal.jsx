import { useState } from 'react';
import { X, Sparkles } from 'lucide-react';
import SafeIcon from '../shared/SafeIcon';
import BudtenderQueryForm from './BudtenderQueryForm';
import BudtenderResultCard from './BudtenderResultCard';
import { callGeminiAPI } from '../../lib/gemini';

const AIBudtenderModal = ({ isOpen, setIsOpen, catalog, onProductClick }) => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleAsk = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    setError('');
    setResult(null);

    const systemInstruction = `You are a sophisticated, high-end AI Budtender. You help users find the perfect cannabis product based on the 'vibe' or effect they want.
Analyze this available local catalog: ${JSON.stringify(catalog.map(c => ({ id: c.id, name: c.name, type: c.type, thc: c.thc, price: c.price, brand: c.brand })))}.
Select exactly ONE product that best matches the user's request.
Provide a 2-sentence explanation of why it fits perfectly.
You MUST respond with valid JSON matching this schema: { "recommendedId": integer, "explanation": "string" }`;

    try {
      const response = await callGeminiAPI(query, systemInstruction, true);
      const parsed = JSON.parse(response.replace(/```json/g, '').replace(/```/g, '').trim());
      const matchedProduct = catalog.find(p => p.id === parsed.recommendedId);
      if (!matchedProduct) throw new Error('Could not match ID');
      setResult({ product: matchedProduct, explanation: parsed.explanation });
    } catch {
      setError('The Budtender needs a moment to restock. Try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[600] flex items-center justify-center p-4 animate-in fade-in duration-500">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-xl" onClick={() => setIsOpen(false)} />
      <div className="bg-[#0a0a0a] border border-white/10 rounded-[32px] p-8 max-w-2xl w-full relative z-10 shadow-[0_40px_80px_-20px_rgba(217,70,239,0.2)] flex flex-col scale-in-center">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-fuchsia-500/10 rounded-xl border border-fuchsia-500/20">
              <SafeIcon icon={Sparkles} className="w-5 h-5 text-fuchsia-500" />
            </div>
            <div>
              <h2 className="text-xl font-medium text-white tracking-tight">AI Budtender</h2>
              <div className="text-[9px] font-mono text-fuchsia-500/70 uppercase tracking-widest">Powered by Gemini</div>
            </div>
          </div>
          <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/5 rounded-full transition-colors">
            <SafeIcon icon={X} className="w-5 h-5 text-white" />
          </button>
        </div>

        {result ? (
          <BudtenderResultCard
            result={result}
            onProductClick={() => { setIsOpen(false); onProductClick(result.product); }}
            onStartOver={() => { setResult(null); setQuery(''); }}
          />
        ) : (
          <BudtenderQueryForm
            query={query}
            setQuery={setQuery}
            onSubmit={handleAsk}
            loading={loading}
            error={error}
          />
        )}
      </div>
    </div>
  );
};

export default AIBudtenderModal;
