import { useState } from 'react';
import { Sparkles, Loader2 } from 'lucide-react';
import SafeIcon from '../../shared/SafeIcon';
import { callGeminiAPI } from '../../../lib/gemini';
import { MOCK_HEATMAP_DATA } from '../../../data/heatmap';

const AIExecutiveBrief = () => {
  const [aiBrief, setAiBrief] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const generate = async () => {
    setIsGenerating(true);
    setAiBrief(null);
    const systemInstruction = `You are an elite market analyst for a B2B cannabis intelligence platform. Read the provided state-by-state heatmap data: ${JSON.stringify(MOCK_HEATMAP_DATA)}. Write a concise, 3-sentence executive briefing highlighting the most critical volatility risk and the strongest growth opportunity. Use a professional, data-driven tone.`;
    try {
      const response = await callGeminiAPI('Generate Market Brief', systemInstruction);
      setAiBrief(response);
    } catch {
      setAiBrief('Error generating brief. Please try again later.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="mb-12 bg-gradient-to-br from-[#0a0a0a] to-[#050505] border border-fuchsia-500/20 rounded-[32px] p-8 md:p-10 shadow-[0_0_30px_rgba(217,70,239,0.05)] relative overflow-hidden">
      <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none">
        <SafeIcon icon={Sparkles} className="w-48 h-48 text-fuchsia-500" />
      </div>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-6 relative z-10">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-fuchsia-500/10 rounded-xl border border-fuchsia-500/20">
            <SafeIcon icon={Sparkles} className="w-5 h-5 text-fuchsia-500" />
          </div>
          <div>
            <h3 className="text-lg font-medium text-white">AI Executive Brief</h3>
            <p className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">Powered by Gemini</p>
          </div>
        </div>
        {!aiBrief && !isGenerating && (
          <button
            onClick={generate}
            className="px-6 py-3 bg-white/[0.05] hover:bg-fuchsia-600/20 border border-white/10 hover:border-fuchsia-500/30 text-white text-[10px] font-mono uppercase tracking-widest rounded-xl transition-all"
          >
            ✨ Generate Market Brief
          </button>
        )}
      </div>
      <div className="relative z-10 min-h-[60px] flex items-center">
        {isGenerating && (
          <div className="flex items-center space-x-3 text-fuchsia-400">
            <SafeIcon icon={Loader2} className="w-4 h-4 animate-spin" />
            <span className="text-xs font-mono uppercase tracking-widest animate-pulse">Analyzing regional node data...</span>
          </div>
        )}
        {aiBrief && (
          <p className="text-zinc-300 font-serif italic leading-relaxed md:text-lg animate-in fade-in duration-700">"{aiBrief}"</p>
        )}
        {!aiBrief && !isGenerating && (
          <p className="text-zinc-600 font-serif italic">Run a generative analysis on current market heatmap data.</p>
        )}
      </div>
    </div>
  );
};

export default AIExecutiveBrief;
