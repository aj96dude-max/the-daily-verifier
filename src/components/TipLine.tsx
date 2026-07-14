import React, { useState, useEffect } from 'react';
import { SAMPLE_CLAIMS } from '@/lib/mockApi';
import { SampleClaim } from '@/types';
import { Send, Radio, Terminal, AlertCircle, Sparkles, Link, FileText, RotateCcw } from 'lucide-react';

interface TipLineProps {
  onInvestigate: (query: string) => void;
  isLoading: boolean;
  onReset: () => void;
  hasActiveResult: boolean;
}

const TELEGRAPH_STEPS = [
  "ESTABLISHING TELEGRAPH CONNECTION WITH RAG MAINFRAME...",
  "EXTRACTING TEXT & CLAIMS FROM WIRE DESPATCH...",
  "CONVERTING CORE CLAIM INTO SEARCH ENGINE WIRE QUERIES...",
  "INTERROGATING BRAVE SEARCH & GOOGLE FACT CHRONICLES...",
  "AI FORENSIC ENGINE COMPARING EVIDENCE AGAINST NEURAL LOGS...",
  "STAMPING VERDICT & PREPARING FRONT PAGE BROADSHEET..."
];

export default function TipLine({ onInvestigate, isLoading, onReset, hasActiveResult }: TipLineProps) {
  const [query, setQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'TEXT' | 'URL'>('TEXT');
  const [loadingStepIndex, setLoadingStepIndex] = useState(0);

  // Cycling loading steps for realistic telegraph feel
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isLoading) {
      setLoadingStepIndex(0);
      interval = setInterval(() => {
        setLoadingStepIndex((prev) => (prev + 1) % TELEGRAPH_STEPS.length);
      }, 350);
    }
    return () => clearInterval(interval);
  }, [isLoading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim() || isLoading) return;
    onInvestigate(query);
  };

  const handleSelectSample = (sample: SampleClaim) => {
    setQuery(sample.query);
    setActiveTab(sample.type);
    onInvestigate(sample.query);
  };

  return (
    <section className="w-full newspaper-border bg-parchment-light p-4 md:p-6 mb-8 shadow-[4px_4px_0px_0px_#2C2A29]">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 mb-4 border-b border-ink/40 gap-2">
        <div className="flex items-center gap-2">
          <Radio className="w-5 h-5 text-crimson animate-pulse" />
          <h2 className="font-headline text-xl md:text-2xl font-bold uppercase tracking-tight text-ink">
            The Tip Line: Wire Your Query
          </h2>
        </div>
        <div className="flex items-center gap-2 font-typewriter text-xs text-ink/80 bg-parchment px-2 py-1 border border-ink/30">
          <Terminal className="w-3.5 h-3.5 text-forest" />
          <span>STATUS: READY FOR DESPATCH</span>
        </div>
      </div>

      {/* Input Mode Tabs */}
      <div className="flex gap-2 mb-3 font-typewriter text-xs uppercase font-bold">
        <button
          type="button"
          onClick={() => setActiveTab('TEXT')}
          className={`px-3 py-1.5 flex items-center gap-1.5 border transition-colors ${
            activeTab === 'TEXT'
              ? 'bg-ink text-parchment border-ink shadow-[2px_2px_0px_0px_#8B1E0B]'
              : 'bg-parchment text-ink border-ink/40 hover:bg-parchment-dark'
          }`}
        >
          <FileText className="w-3.5 h-3.5" /> Submit Claim Text
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('URL')}
          className={`px-3 py-1.5 flex items-center gap-1.5 border transition-colors ${
            activeTab === 'URL'
              ? 'bg-ink text-parchment border-ink shadow-[2px_2px_0px_0px_#8B1E0B]'
              : 'bg-parchment text-ink border-ink/40 hover:bg-parchment-dark'
          }`}
        >
          <Link className="w-3.5 h-3.5" /> Submit Article Link (URL)
        </button>
      </div>

      {/* Form Area */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <div className="relative">
          <label htmlFor="wire-input" className="block font-typewriter text-xs font-bold uppercase tracking-wider text-ink/80 mb-1.5">
            {activeTab === 'TEXT' 
              ? 'Type or paste any news article, viral message, quote, or rumor below:' 
              : 'Enter the exact URL of the online despatch or article (`https://...`):'}
          </label>
          <textarea
            id="wire-input"
            rows={activeTab === 'TEXT' ? 4 : 2}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              activeTab === 'TEXT'
                ? "e.g., Breaking wire: Secret government document reveals 5G towers are broadcasting midnight pulse waves to induce late-night shopping..."
                : "e.g., https://wire.iea.org/dispatch/2026/global-renewables-report-solar-vs-nuclear-capacity"
            }
            disabled={isLoading}
            className="w-full bg-parchment font-typewriter text-sm sm:text-base text-ink p-3 newspaper-border focus:outline-none focus:ring-2 focus:ring-crimson/50 focus:border-crimson placeholder:text-ink/40 disabled:opacity-50 transition-all shadow-inner"
          />
          <div className="absolute right-2 bottom-2 font-typewriter text-[10px] text-ink/50 uppercase">
            {query.length} CHARS &bull; TYPEWRITER INPUT
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mt-1">
          <div className="flex items-center gap-2 font-typewriter text-xs text-ink/70">
            <AlertCircle className="w-4 h-4 text-crimson shrink-0" />
            <span>AI will cross-reference real-time news wires & grounded databases.</span>
          </div>

          <div className="flex items-center gap-3">
            {hasActiveResult && !isLoading && (
              <button
                type="button"
                onClick={() => { setQuery(''); onReset(); }}
                className="px-4 py-2.5 bg-parchment border border-ink text-ink font-typewriter text-xs sm:text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 hover:bg-parchment-dark transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Clear & Reset
              </button>
            )}

            <button
              type="submit"
              disabled={isLoading || !query.trim()}
              className="px-6 py-3 bg-crimson text-parchment font-headline text-sm sm:text-base font-bold tracking-widest uppercase flex items-center justify-center gap-2 typewriter-btn disabled:opacity-50 disabled:cursor-not-allowed border border-ink"
            >
              {isLoading ? (
                <>
                  <Radio className="w-4 h-4 animate-spin" />
                  <span>Telegraphing...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Investigate Claim</span>
                </>
              )}
            </button>
          </div>
        </div>
      </form>

      {/* Telegraphing Loading Overlay Box */}
      {isLoading && (
        <div className="mt-6 border-2 border-dashed border-crimson bg-parchment p-4 md:p-6 text-center animate-pulse relative overflow-hidden shadow-md">
          <div className="flex items-center justify-center gap-3 mb-3 text-crimson">
            <Radio className="w-6 h-6 animate-bounce" />
            <h3 className="font-headline text-lg sm:text-xl font-bold uppercase tracking-widest">
              Telegraphing The Mainframe...
            </h3>
            <Radio className="w-6 h-6 animate-bounce" />
          </div>
          <div className="font-typewriter text-xs sm:text-sm text-ink font-bold bg-parchment-light py-2 px-3 border border-ink/30 inline-block max-w-xl mx-auto shadow-inner">
            <span className="text-crimson mr-2">[WIRE STATUS]:</span>
            {TELEGRAPH_STEPS[loadingStepIndex]}
          </div>
          <div className="w-full bg-parchment-dark h-2 mt-4 border border-ink overflow-hidden">
            <div 
              className="bg-crimson h-full transition-all duration-300 ease-out"
              style={{ width: `${((loadingStepIndex + 1) / TELEGRAPH_STEPS.length) * 100}%` }}
            />
          </div>
          <p className="font-typewriter text-[11px] text-ink/60 mt-2 uppercase">
            Please hold wire while the AI separates fact from fiction...
          </p>
        </div>
      )}

      {/* Pre-loaded Breaking Wire Samples */}
      <div className="mt-6 pt-5 border-t border-ink/30">
        <div className="flex items-center gap-2 mb-3">
          <Sparkles className="w-4 h-4 text-crimson" />
          <h3 className="font-headline text-xs sm:text-sm font-bold uppercase tracking-wider text-ink">
            Breaking Wire Samples & Rumors (Click Any To Test Forensic Engine):
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {SAMPLE_CLAIMS.map((sample) => (
            <div
              key={sample.id}
              onClick={() => handleSelectSample(sample)}
              className="group border border-ink/40 bg-parchment p-3 hover:border-ink hover:bg-parchment-dark cursor-pointer transition-all typewriter-btn text-left flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-[10px] font-typewriter uppercase tracking-wider mb-1">
                  <span className={`font-bold px-1.5 py-0.5 border ${
                    sample.category.includes('HOAX') || sample.category.includes('QUACKERY')
                      ? 'bg-crimson text-parchment border-crimson'
                      : sample.category.includes('CONSENSUS')
                      ? 'bg-forest text-parchment border-forest'
                      : 'bg-amber-800 text-parchment border-amber-800'
                  }`}>
                    {sample.category}
                  </span>
                  <span className="text-ink/60">{sample.type === 'URL' ? '🔗 URL LINK' : '📜 TEXT WIRE'}</span>
                </div>
                <h4 className="font-headline text-sm font-bold text-ink group-hover:text-crimson line-clamp-1 mt-1 leading-snug">
                  {sample.title}
                </h4>
                <p className="font-body text-xs text-ink/80 line-clamp-2 mt-1 italic">
                  &quot;{sample.preview}&quot;
                </p>
              </div>
              <div className="mt-2 text-right font-typewriter text-[11px] font-bold text-crimson group-hover:underline flex items-center justify-end gap-1">
                <span>Load &amp; Investigate</span> &rarr;
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
