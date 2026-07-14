import React from 'react';
import { X, Cpu, Search, Database, ShieldAlert, CheckCircle, ArrowRight, Layers, Radio } from 'lucide-react';

interface BackendArchitectureModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BackendArchitectureModal({ isOpen, onClose }: BackendArchitectureModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="w-full max-w-4xl newspaper-double-border bg-parchment p-6 md:p-8 relative shadow-[8px_8px_0px_0px_#2C2A29] max-h-[90vh] overflow-y-auto my-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 border border-ink bg-parchment-light hover:bg-crimson hover:text-parchment transition-colors font-typewriter text-xs font-bold uppercase flex items-center gap-1"
        >
          <X className="w-4 h-4" /> Close Schematic
        </button>

        {/* Modal Header */}
        <div className="border-b-2 border-ink pb-4 mb-6">
          <div className="flex items-center gap-2 font-typewriter text-xs font-bold text-crimson uppercase tracking-widest mb-1">
            <Radio className="w-4 h-4 animate-pulse" />
            <span>NEURAL RAG SYSTEM TECHNICAL SCHEMATIC</span>
          </div>
          <h2 className="font-headline text-2xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-ink">
            The Daily Verifier RAG Grounding Pipeline
          </h2>
          <p className="font-body text-xs sm:text-sm text-ink/80 italic mt-1">
            How our dual-layer artificial intelligence engine eliminates hallucination by grounding every investigation against real-time, high-authority news wires.
          </p>
        </div>

        {/* 5-Step Pipeline Grid */}
        <div className="space-y-4">
          <div className="border border-ink p-4 bg-parchment-light relative">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-ink text-parchment font-headline text-lg font-bold flex items-center justify-center shrink-0">
                  I
                </div>
                <div>
                  <span className="font-typewriter text-[10px] uppercase tracking-widest font-bold text-crimson">
                    STEP 1: WIRE INGESTION &amp; SCRAPING
                  </span>
                  <h3 className="font-headline text-base sm:text-lg font-bold text-ink">
                    Web Scraper / News API Ingestion Engine
                  </h3>
                </div>
              </div>
              <span className="font-typewriter text-[10px] bg-parchment border border-ink px-2 py-1 font-semibold text-ink/80">
                RAW TELEMETRY INPUT
              </span>
            </div>
            <p className="font-body text-xs sm:text-sm text-ink/80 mt-3 border-t border-ink/20 pt-2 leading-relaxed">
              Extracts clean textual claims, headline metadata, and structural quotes from any user-submitted URL or raw text wire using high-speed DOM parsing and article extraction heuristics.
            </p>
          </div>

          <div className="flex justify-center -my-2 text-ink/60">
            <ArrowRight className="w-5 h-5 rotate-90" />
          </div>

          <div className="border border-ink p-4 bg-parchment-light relative">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-ink text-parchment font-headline text-lg font-bold flex items-center justify-center shrink-0">
                  II
                </div>
                <div>
                  <span className="font-typewriter text-[10px] uppercase tracking-widest font-bold text-crimson">
                    STEP 2: DISTILLATION &amp; QUERY SYNTHESIS
                  </span>
                  <h3 className="font-headline text-base sm:text-lg font-bold text-ink">
                    Small LLM (Llama 3 / GPT-4o-mini) Query Generator
                  </h3>
                </div>
              </div>
              <span className="font-typewriter text-[10px] bg-parchment border border-ink px-2 py-1 font-semibold text-ink/80">
                SEMANTIC COMPRESSION
              </span>
            </div>
            <p className="font-body text-xs sm:text-sm text-ink/80 mt-3 border-t border-ink/20 pt-2 leading-relaxed">
              Analyzes complex rhetorical narratives and converts the core factual assertions into targeted, precision-engineered search engine queries optimized for factual extraction.
            </p>
          </div>

          <div className="flex justify-center -my-2 text-ink/60">
            <ArrowRight className="w-5 h-5 rotate-90" />
          </div>

          <div className="border border-ink p-4 bg-parchment-light relative">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-ink text-parchment font-headline text-lg font-bold flex items-center justify-center shrink-0">
                  III
                </div>
                <div>
                  <span className="font-typewriter text-[10px] uppercase tracking-widest font-bold text-forest">
                    STEP 3: GROUNDING &amp; CHRONICLE RETRIEVAL
                  </span>
                  <h3 className="font-headline text-base sm:text-lg font-bold text-ink">
                    Brave Search API &amp; Google Fact Check Tools API
                  </h3>
                </div>
              </div>
              <span className="font-typewriter text-[10px] bg-forest text-parchment px-2 py-1 font-bold">
                REAL-TIME GROUNDING
              </span>
            </div>
            <p className="font-body text-xs sm:text-sm text-ink/80 mt-3 border-t border-ink/20 pt-2 leading-relaxed">
              Pulls real-time, high-authority articles, academic telemetry, and official institutional despatches regarding the specific claim. Filters out low-authority blogs and unverified social media chatter.
            </p>
          </div>

          <div className="flex justify-center -my-2 text-ink/60">
            <ArrowRight className="w-5 h-5 rotate-90" />
          </div>

          <div className="border border-ink p-4 bg-parchment-light relative">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-ink text-parchment font-headline text-lg font-bold flex items-center justify-center shrink-0">
                  IV
                </div>
                <div>
                  <span className="font-typewriter text-[10px] uppercase tracking-widest font-bold text-crimson">
                    STEP 4: FORENSIC ADVERSARIAL VERIFICATION
                  </span>
                  <h3 className="font-headline text-base sm:text-lg font-bold text-ink">
                    Advanced LLM (GPT-4o or Claude 3.5 Sonnet) Forensic Comparator
                  </h3>
                </div>
              </div>
              <span className="font-typewriter text-[10px] bg-parchment border border-ink px-2 py-1 font-semibold text-ink/80">
                DEEP REASONING
              </span>
            </div>
            <p className="font-body text-xs sm:text-sm text-ink/80 mt-3 border-t border-ink/20 pt-2 leading-relaxed">
              Compares the user&apos;s submitted text against the retrieved trusted API results line-by-line. Checks for subtle discrepancies, statistical exaggerations, logical leaps, and emotional manipulation fallacies.
            </p>
          </div>

          <div className="flex justify-center -my-2 text-ink/60">
            <ArrowRight className="w-5 h-5 rotate-90" />
          </div>

          <div className="border border-ink p-4 bg-parchment-dark relative shadow-[3px_3px_0px_0px_#2C2A29]">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-crimson text-parchment font-headline text-lg font-bold flex items-center justify-center shrink-0">
                  V
                </div>
                <div>
                  <span className="font-typewriter text-[10px] uppercase tracking-widest font-bold text-ink/70">
                    STEP 5: STRUCTURED BROADSHEET FORMATTING
                  </span>
                  <h3 className="font-headline text-base sm:text-lg font-bold text-ink">
                    JSON Formatter &amp; Vintage UI Rendering Engine
                  </h3>
                </div>
              </div>
              <span className="font-typewriter text-[10px] bg-ink text-parchment px-2 py-1 font-bold">
                BROADSHEET OUTPUT
              </span>
            </div>
            <p className="font-body text-xs sm:text-sm text-ink/90 mt-3 border-t border-ink/30 pt-2 leading-relaxed font-semibold">
              Structures the verified facts, rhetorical critique, truth score index (0-100%), and citation despatches into a precise JSON schema tailored to render directly inside our 1920s broadsheet layout without formatting drift.
            </p>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-8 pt-4 border-t border-ink flex flex-col sm:flex-row items-center justify-between gap-4 font-typewriter text-xs text-ink/80">
          <span>&bull; RAG PIPELINE SPECIFICATION &bull; ADVANCED AGENTIC CODING</span>
          <button
            onClick={onClose}
            className="px-6 py-2 bg-ink text-parchment font-bold uppercase tracking-wider hover:bg-crimson transition-colors typewriter-btn"
          >
            Return to Broadsheet Front Page
          </button>
        </div>
      </div>
    </div>
  );
}
