import React from 'react';
import { CitationItem } from '@/types';
import { BookOpen, ExternalLink, ShieldCheck, Award } from 'lucide-react';

interface CitationLedgerProps {
  citations: CitationItem[];
}

export default function CitationLedger({ citations }: CitationLedgerProps) {
  if (!citations || citations.length === 0) return null;

  return (
    <section className="w-full newspaper-border bg-parchment p-4 md:p-6 mb-12 shadow-[4px_4px_0px_0px_#2C2A29]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 mb-5 border-b border-ink gap-2">
        <div className="flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-crimson" />
          <h2 className="font-headline text-xl sm:text-2xl font-bold uppercase tracking-tight text-ink">
            Citation Ledger &amp; Telegraph Sources
          </h2>
        </div>
        <span className="font-typewriter text-xs text-ink/80 bg-parchment-light px-2.5 py-1 border border-ink/40">
          CLASSIFIED DESPATCHES &bull; GROUNDED REFERENCES ({citations.length})
        </span>
      </div>

      <div className="font-typewriter text-xs text-ink/80 mb-4 italic">
        * The following primary despatches and news wires were interrogated by our RAG Grounding Engine to verify the authenticity of the claim on record.
      </div>

      {/* Classified Ads Styled Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {citations.map((cit) => (
          <div
            key={cit.id}
            className="border border-ink/60 bg-parchment-light p-3.5 flex flex-col justify-between hover:border-ink transition-all shadow-xs group"
          >
            <div>
              {/* Top Row: Wire Code & Reliability */}
              <div className="flex items-center justify-between font-typewriter text-[10px] uppercase tracking-wider mb-2 border-b border-ink/20 pb-1.5">
                <span className="font-bold text-ink/70">
                  [{cit.wireCode}]
                </span>
                <span className="flex items-center gap-1 font-bold text-forest bg-forest/10 px-1.5 py-0.5 rounded-xs">
                  <ShieldCheck className="w-3 h-3" /> RELIABILITY: {cit.reliabilityScore}%
                </span>
              </div>

              {/* Source Name */}
              <h3 className="font-headline text-base font-bold text-ink group-hover:text-crimson transition-colors flex items-center justify-between gap-1">
                <span>{cit.sourceName}</span>
              </h3>

              {/* Excerpt */}
              <p className="font-body text-xs text-ink/80 italic mt-2 leading-relaxed bg-parchment p-2 border-l border-ink/40">
                &quot;{cit.excerpt}&quot;
              </p>
            </div>

            {/* Bottom Link Bar */}
            <div className="mt-3 pt-2 border-t border-ink/20 flex items-center justify-between font-typewriter text-[11px] text-crimson font-bold">
              <span className="flex items-center gap-1 text-ink/60 text-[10px]">
                <Award className="w-3 h-3 text-amber-700" /> ACCREDITED WIRE
              </span>
              <a
                href={cit.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline flex items-center gap-1 group-hover:text-ink"
              >
                <span>Inspect Chronicle</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
