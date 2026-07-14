import React from 'react';
import { AnalysisResult } from '@/types';
import { History, Trash2, ChevronRight, CheckCircle2, ShieldAlert, AlertTriangle } from 'lucide-react';

interface TelegraphArchiveProps {
  history: AnalysisResult[];
  activeResultId?: string;
  onSelectResult: (result: AnalysisResult) => void;
  onClearHistory: () => void;
}

export default function TelegraphArchive({
  history,
  activeResultId,
  onSelectResult,
  onClearHistory,
}: TelegraphArchiveProps) {
  if (history.length <= 1) return null; // Only show when there are multiple items

  return (
    <section className="w-full newspaper-border bg-parchment-light p-4 md:p-6 mb-12 shadow-[4px_4px_0px_0px_#2C2A29]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 mb-4 border-b border-ink gap-2">
        <div className="flex items-center gap-2">
          <History className="w-5 h-5 text-crimson" />
          <h2 className="font-headline text-lg sm:text-xl font-bold uppercase tracking-tight text-ink">
            Telegraph Dispatch Log &amp; Verification Archive ({history.length} Records)
          </h2>
        </div>

        <button
          onClick={onClearHistory}
          type="button"
          className="px-3 py-1 font-typewriter text-xs font-bold text-crimson border border-crimson/50 hover:bg-crimson hover:text-parchment transition-colors flex items-center gap-1 self-start sm:self-auto"
        >
          <Trash2 className="w-3.5 h-3.5" /> Clear Dispatch Log
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {history.map((item) => {
          const isSelected = item.id === activeResultId;
          const getIcon = () => {
            if (item.verdict === 'VERIFIED FACT') return <CheckCircle2 className="w-4 h-4 text-forest shrink-0" />;
            if (item.verdict === 'PARTIALLY TRUE') return <AlertTriangle className="w-4 h-4 text-amber-800 shrink-0" />;
            return <ShieldAlert className="w-4 h-4 text-crimson shrink-0" />;
          };

          return (
            <div
              key={item.id}
              onClick={() => onSelectResult(item)}
              className={`p-3 border cursor-pointer transition-all flex flex-col justify-between ${
                isSelected
                  ? 'bg-ink text-parchment border-ink shadow-[3px_3px_0px_0px_#8B1E0B]'
                  : 'bg-parchment border-ink/40 hover:border-ink hover:bg-parchment-dark'
              }`}
            >
              <div>
                <div className="flex items-center justify-between text-[10px] font-typewriter uppercase tracking-wider mb-1.5 opacity-80">
                  <span className="font-bold flex items-center gap-1">
                    {getIcon()} {item.verdict}
                  </span>
                  <span>{item.score}% INDEX</span>
                </div>

                <h4 className={`font-headline text-xs font-bold line-clamp-2 leading-snug ${
                  isSelected ? 'text-parchment' : 'text-ink'
                }`}>
                  {item.headline}
                </h4>
              </div>

              <div className={`mt-2 pt-2 border-t flex items-center justify-between font-typewriter text-[10px] uppercase font-bold ${
                isSelected ? 'border-parchment/20 text-parchment/80' : 'border-ink/20 text-ink/60'
              }`}>
                <span>{new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                <span className="flex items-center gap-0.5">
                  Inspect <ChevronRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
