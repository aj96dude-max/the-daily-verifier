import React, { useState } from 'react';
import { AnalysisResult, BiasAnalysisItem } from '@/types';
import { Search, ShieldCheck, AlertOctagon, FileCheck, Check, Copy } from 'lucide-react';

interface EditorsDeskProps {
  result: AnalysisResult;
}

export default function EditorsDesk({ result }: EditorsDeskProps) {
  const [activeBiasId, setActiveBiasId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopyReport = () => {
    const text = `=== THE DAILY VERIFIER DISPATCH ===\nHEADLINE: ${result.headline}\nVERDICT: ${result.verdict} (${result.score}% Authenticity)\nAI SUMMARY: ${result.aiNotes}\n\n=== VERIFIED FACTS ===\n${result.verified_facts.map(f => `* ${f.fact} (Source: ${f.source})`).join('\n')}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  // Helper to highlight phrases inside the original text
  const renderHighlightedText = (text: string, biases: BiasAnalysisItem[]) => {
    if (!biases || biases.length === 0) return <p className="drop-cap leading-relaxed text-ink/90">{text}</p>;

    // Find the first matching bias phrase to highlight cleanly
    let highlightedHtml = text;
    biases.forEach((bias) => {
      if (bias.phrase && text.includes(bias.phrase)) {
        const bgClass = bias.severity === 'high' 
          ? 'bg-crimson/20 border-b-2 border-crimson font-bold text-ink px-1 cursor-pointer' 
          : 'bg-amber-600/20 border-b-2 border-amber-800 font-semibold text-ink px-1 cursor-pointer';
        highlightedHtml = highlightedHtml.replace(
          bias.phrase,
          `<mark class="${bgClass}" title="Forensic Flag: ${bias.type}">${bias.phrase}</mark>`
        );
      }
    });

    return (
      <p 
        className="drop-cap leading-relaxed text-ink/90 font-body"
        dangerouslySetInnerHTML={{ __html: highlightedHtml }}
      />
    );
  };

  return (
    <section className="w-full newspaper-border bg-parchment p-4 md:p-6 mb-8 shadow-[4px_4px_0px_0px_#2C2A29]">
      {/* Section Masthead Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-3 mb-6 border-b border-ink/40 gap-3">
        <div>
          <span className="font-typewriter text-[10px] uppercase tracking-widest font-bold text-ink/60 block">
            FORENSIC BREAKDOWN &nbsp;|&nbsp; TWO-COLUMN BROADSHEET
          </span>
          <h2 className="font-headline text-2xl sm:text-3xl font-black uppercase text-ink tracking-tight flex items-center gap-2">
            The Editor&apos;s Desk: Side-by-Side Verification
          </h2>
        </div>

        <button
          onClick={handleCopyReport}
          type="button"
          className="px-3 py-1.5 bg-parchment-light border border-ink font-typewriter text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 hover:bg-parchment-dark transition-colors typewriter-btn"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-forest" /> : <Copy className="w-3.5 h-3.5 text-ink" />}
          <span>{copied ? 'Telegraph Copied!' : 'Copy Dispatch Wire'}</span>
        </button>
      </div>

      {/* Two-Column Newspaper Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
        {/* Left Column: The Claim & Bias Analysis */}
        <div className="flex flex-col gap-5 lg:border-r lg:border-ink/40 lg:pr-8">
          <div className="border-b border-ink/40 pb-2 flex items-center justify-between">
            <h3 className="font-headline text-lg sm:text-xl font-bold uppercase tracking-wider text-crimson flex items-center gap-1.5">
              <Search className="w-4 h-4" /> Column I: The Original Claim &amp; Rhetoric
            </h3>
            <span className="font-typewriter text-[10px] uppercase bg-crimson text-parchment px-1.5 py-0.5 font-bold">
              {result.bias_analysis.length} FORENSIC FLAGS
            </span>
          </div>

          {/* Original Text with Inline Highlights */}
          <div className="bg-parchment-light p-4 border border-ink/50 shadow-inner">
            <div className="font-typewriter text-[10px] uppercase text-ink/60 mb-2 border-b border-ink/20 pb-1 flex justify-between">
              <span>WIRE SOURCE QUOTE &bull; INLINE HIGHLIGHTS</span>
              <span className="text-crimson font-bold">&larr; Hover/Click highlights</span>
            </div>
            {renderHighlightedText(result.inputQuery, result.bias_analysis)}
          </div>

          {/* Rhetorical Analysis Breakdown Cards */}
          <div className="flex flex-col gap-3 mt-1">
            <h4 className="font-typewriter text-xs font-bold uppercase tracking-wider text-ink/80 border-b border-ink/30 pb-1">
              Rhetorical Audit &amp; Detected Fallacies:
            </h4>

            {result.bias_analysis.map((bias) => (
              <div
                key={bias.id}
                onClick={() => setActiveBiasId(activeBiasId === bias.id ? null : bias.id)}
                className={`p-3.5 border transition-all cursor-pointer ${
                  activeBiasId === bias.id
                    ? 'bg-parchment-light border-ink shadow-[3px_3px_0px_0px_#2C2A29]'
                    : 'bg-parchment border-ink/40 hover:border-ink hover:bg-parchment-light'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-1">
                  <span className={`font-typewriter text-[10px] font-bold uppercase px-1.5 py-0.5 border ${
                    bias.severity === 'high'
                      ? 'bg-crimson text-parchment border-crimson'
                      : bias.severity === 'medium'
                      ? 'bg-amber-800 text-parchment border-amber-800'
                      : 'bg-ink/10 text-ink border-ink/40'
                  }`}>
                    {bias.type}
                  </span>
                  <span className="font-typewriter text-[10px] uppercase text-ink/60 font-semibold">
                    SEVERITY: {bias.severity.toUpperCase()}
                  </span>
                </div>

                <div className="font-body text-xs sm:text-sm font-semibold text-ink my-1.5 italic bg-ink/5 p-1.5 border-l-2 border-ink/60">
                  &quot;{bias.phrase}&quot;
                </div>

                <p className="font-body text-xs text-ink/80 leading-relaxed">
                  <strong className="font-typewriter uppercase text-crimson mr-1">[Forensic Critique]:</strong>
                  {bias.explanation}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: The Verified Record */}
        <div className="flex flex-col gap-5">
          <div className="border-b border-ink/40 pb-2 flex items-center justify-between">
            <h3 className="font-headline text-lg sm:text-xl font-bold uppercase tracking-wider text-forest flex items-center gap-1.5">
              <ShieldCheck className="w-5 h-5" /> Column II: The Verified Record
            </h3>
            <span className="font-typewriter text-[10px] uppercase bg-forest text-parchment px-1.5 py-0.5 font-bold">
              GROUNDED RAG DATA
            </span>
          </div>

          {/* Verified Record Lead Box */}
          <div className="bg-parchment-light p-4 border border-ink/50 shadow-inner">
            <div className="font-typewriter text-[10px] uppercase text-forest font-bold mb-2 border-b border-forest/30 pb-1 flex justify-between">
              <span>OFFICIAL FACT CHRONICLE &bull; EVIDENCE VERIFIED</span>
              <span>CONFIDENCE: {result.score}%</span>
            </div>
            <p className="font-body text-sm text-ink/90 leading-relaxed font-semibold">
              Following exhaustive automated query of high-authority wire agencies and real-time public registries, the editorial board presents the official verified facts regarding this inquiry:
            </p>
          </div>

          {/* Bulleted Facts List */}
          <div className="flex flex-col gap-4 mt-1">
            <h4 className="font-typewriter text-xs font-bold uppercase tracking-wider text-ink/80 border-b border-ink/30 pb-1">
              Cross-Referenced Factual Ledger:
            </h4>

            {result.verified_facts.map((vf, index) => (
              <div
                key={vf.id}
                className="p-4 bg-parchment border border-ink shadow-[2px_2px_0px_0px_#2E4D3A] relative overflow-hidden"
              >
                {/* Decorative index indicator */}
                <div className="absolute top-0 right-0 bg-forest text-parchment font-typewriter text-[10px] font-bold px-2 py-0.5">
                  FACT #{index + 1}
                </div>

                <div className="flex items-start gap-2.5 mt-1">
                  <FileCheck className="w-5 h-5 text-forest shrink-0 mt-0.5" />
                  <div className="space-y-2">
                    <p className="font-body text-xs sm:text-sm text-ink leading-relaxed">
                      {vf.fact}
                    </p>

                    <div className="pt-2 border-t border-ink/20 flex flex-wrap items-center justify-between gap-2 text-[11px] font-typewriter">
                      <span className="text-forest font-bold">
                        &bull; Source Authority: {vf.source}
                      </span>
                      <span className="text-ink/60">
                        Date of Record: {vf.date}
                      </span>
                    </div>

                    {vf.context && (
                      <div className="text-[11px] font-body italic text-ink/70 bg-forest/5 p-2 border-l border-forest">
                        <span className="font-typewriter uppercase text-[10px] font-bold text-forest not-italic mr-1">
                          [Contextual Note]:
                        </span>
                        {vf.context}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Editor Assurance Note */}
          <div className="mt-auto pt-4 border-t border-ink/30 text-center font-typewriter text-xs text-ink/70 italic">
            &quot;Truth is the most valuable currency of our republic. Every fact herein is grounded against verifiable institutional records.&quot;
            <span className="block font-bold text-ink/90 not-italic mt-1 uppercase text-[10px]">
              — The Editor-in-Chief, AI RAG Grounding Engine
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
