"use client";

import React, { useState, useEffect } from "react";
import Masthead from "@/components/Masthead";
import TipLine from "@/components/TipLine";
import TruthBarometer from "@/components/TruthBarometer";
import EditorsDesk from "@/components/EditorsDesk";
import CitationLedger from "@/components/CitationLedger";
import TelegraphArchive from "@/components/TelegraphArchive";
import BackendArchitectureModal from "@/components/BackendArchitectureModal";
import { analyzeNews, SAMPLE_CLAIMS } from "@/lib/mockApi";
import { AnalysisResult } from "@/types";
import { Cpu, Radio, Shield, Sparkles } from "lucide-react";

export default function Home() {
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [history, setHistory] = useState<AnalysisResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isArchitectureModalOpen, setIsArchitectureModalOpen] = useState(false);

  // Load initial sample on mount for instant visual impact
  useEffect(() => {
    async function loadInitial() {
      const initial = await analyzeNews(SAMPLE_CLAIMS[0].query);
      setResult(initial);
      setHistory([initial]);
    }
    loadInitial();
  }, []);

  const handleInvestigate = async (query: string) => {
    setIsLoading(true);
    try {
      const data = await analyzeNews(query);
      setResult(data);
      setHistory((prev) => {
        // Avoid duplicate history entries with same input
        const filtered = prev.filter((item) => item.inputQuery !== data.inputQuery);
        return [data, ...filtered];
      });
      // Scroll to the truth barometer smoothly
      setTimeout(() => {
        const element = document.getElementById("barometer-section");
        if (element) element.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } catch (error) {
      console.error("Telegraph communication error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
  };

  const handleClearHistory = () => {
    setHistory([]);
    if (result) setHistory([result]);
  };

  return (
    <div className="min-h-screen bg-parchment text-ink flex flex-col justify-between selection:bg-crimson selection:text-parchment">
      {/* Main Newspaper Container */}
      <main className="max-w-7xl mx-auto w-full px-3 sm:px-6 md:px-8 pt-4 pb-16">
        {/* A. The Masthead */}
        <Masthead onReset={handleReset} />

        {/* B. The Tip Line (Input Section) */}
        <TipLine
          onInvestigate={handleInvestigate}
          isLoading={isLoading}
          onReset={handleReset}
          hasActiveResult={!!result}
        />

        {/* Analysis Dashboard Section */}
        {result && (
          <div id="barometer-section" className="transition-all duration-500 ease-in-out">
            {/* C. The Truth Barometer */}
            <TruthBarometer result={result} />

            {/* D. The Editor's Desk (Detailed AI Breakdown) */}
            <EditorsDesk result={result} />

            {/* E. Citation Ledger (Sources) */}
            <CitationLedger citations={result.citations} />
          </div>
        )}

        {/* F. Telegraph Archive & Dispatch Log */}
        <TelegraphArchive
          history={history}
          activeResultId={result?.id}
          onSelectResult={(item) => {
            setResult(item);
            setTimeout(() => {
              const element = document.getElementById("barometer-section");
              if (element) element.scrollIntoView({ behavior: "smooth" });
            }, 50);
          }}
          onClearHistory={handleClearHistory}
        />

        {/* Interactive Banner to open RAG Schematic */}
        <div className="newspaper-double-border bg-parchment-light p-6 text-center shadow-[4px_4px_0px_0px_#2C2A29] mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <div className="flex items-center gap-1.5 font-typewriter text-xs font-bold uppercase text-crimson mb-1">
              <Cpu className="w-4 h-4" />
              <span>AI Engineering Specification Reference</span>
            </div>
            <h3 className="font-headline text-lg sm:text-xl font-bold uppercase tracking-tight text-ink">
              Curious About How Our RAG Verification Pipeline Eliminates Hallucinations?
            </h3>
            <p className="font-body text-xs sm:text-sm text-ink/80 italic mt-0.5">
              Inspect our dual-layer web scraper, query synthesizer, Brave Search / Google grounding, and adversarial LLM architecture.
            </p>
          </div>

          <button
            onClick={() => setIsArchitectureModalOpen(true)}
            type="button"
            className="px-5 py-3 bg-ink text-parchment font-headline text-xs sm:text-sm font-bold uppercase tracking-widest flex items-center gap-2 typewriter-btn shrink-0 border border-ink hover:bg-crimson transition-colors"
          >
            <Radio className="w-4 h-4 text-parchment animate-pulse" />
            <span>Inspect RAG Pipeline Diagram</span>
          </button>
        </div>
      </main>

      {/* RAG Architecture Modal */}
      <BackendArchitectureModal
        isOpen={isArchitectureModalOpen}
        onClose={() => setIsArchitectureModalOpen(false)}
      />

      {/* Footer / Broadsheet Colophon */}
      <footer className="w-full newspaper-border-t bg-parchment-dark py-8 px-4 text-center font-typewriter text-xs text-ink/80 border-t border-ink">
        <div className="max-w-5xl mx-auto space-y-3">
          <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 font-bold uppercase tracking-wider text-[11px]">
            <span>Est. MMXXVI</span>
            <span>&bull;</span>
            <span className="text-crimson">The Daily Verifier Broadsheet</span>
            <span>&bull;</span>
            <span className="text-forest">Grounded by Retrieval-Augmented Generation</span>
            <span>&bull;</span>
            <span>1920s Vintage Edition</span>
          </div>

          <p className="italic text-[11px] max-w-2xl mx-auto text-ink/70">
            &quot;In an era of deepfakes and algorithmic fabrication, our commitment remains unwavering: rigorous forensic analysis grounded against real-time, accredited telegraph wire despatches.&quot;
          </p>

          <div className="pt-2 border-t border-ink/20 flex flex-wrap justify-center items-center gap-4 text-[10px] text-ink/60 uppercase">
            <span>Built with React &amp; Tailwind CSS</span>
            <span>|</span>
            <span>Next.js App Router Architecture</span>
            <span>|</span>
            <button
              onClick={() => setIsArchitectureModalOpen(true)}
              className="text-crimson font-bold hover:underline cursor-pointer"
            >
              View RAG Pipeline Specification
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
