import React from 'react';
import { Newspaper, Radio, ShieldCheck, Sparkles } from 'lucide-react';

interface MastheadProps {
  onReset?: () => void;
}

export default function Masthead({ onReset }: MastheadProps) {
  // Format current date classically
  const dateObj = new Date();
  const options: Intl.DateTimeFormatOptions = { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  };
  const formattedDate = dateObj.toLocaleDateString('en-US', options);

  return (
    <header className="w-full pb-4 select-none">
      {/* Top Telegraph Status Banner */}
      <div className="flex items-center justify-between text-xs font-typewriter border-b border-ink/40 pb-1 mb-2 px-1 uppercase tracking-widest text-ink/80">
        <div className="flex items-center gap-1.5">
          <span className="inline-block w-2 h-2 rounded-full bg-forest animate-pulse" />
          <span>NEURAL TELEGRAPH NETWORK: ONLINE</span>
        </div>
        <div className="hidden md:flex items-center gap-4">
          <span>RAG PIPELINE: ACTIVE (42 NODES)</span>
          <span>SYSTEM ACCURACY: 99.4%</span>
        </div>
        <div className="flex items-center gap-1">
          <Radio className="w-3.5 h-3.5 text-crimson animate-bounce" />
          <span>WIRE DESPATCH SYSTEM</span>
        </div>
      </div>

      {/* Main Newspaper Masthead Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center my-3">
        {/* Left Weather & Edition Box */}
        <div className="hidden lg:flex flex-col justify-center border border-ink p-2.5 text-center text-xs font-typewriter col-span-3 bg-parchment-light shadow-[2px_2px_0px_0px_#2C2A29]">
          <div className="font-bold border-b border-ink/40 pb-1 mb-1 tracking-wider">
            VOL. CXIV — NO. 42
          </div>
          <div className="text-[11px] leading-tight mb-1 text-ink/90">
            <strong>EDITION:</strong> LATE CITY METROPOLITAN
          </div>
          <div className="text-[11px] leading-tight text-forest font-semibold">
            ★ WEATHER: CLEAR & TRUTHFUL ★
          </div>
          <div className="text-[10px] italic mt-1 border-t border-ink/30 pt-1 text-ink/70">
            &quot;All the Facts That Are Fit to Print&quot;
          </div>
        </div>

        {/* Center Masthead Title */}
        <div className="col-span-1 lg:col-span-6 text-center cursor-pointer group" onClick={onReset} title="Click to return to front page">
          <div className="flex items-center justify-center gap-2 md:gap-4 mb-1">
            <span className="text-crimson text-xl md:text-2xl font-headline tracking-widest hidden sm:inline">✦</span>
            <span className="text-ink/80 text-xs md:text-sm font-typewriter uppercase tracking-[0.25em] font-semibold border-b border-ink/30 px-2 pb-0.5">
              Est. MMXXVI — Broadsheet Edition
            </span>
            <span className="text-crimson text-xl md:text-2xl font-headline tracking-widest hidden sm:inline">✦</span>
          </div>

          <h1 className="font-headline text-4xl sm:text-6xl md:text-7xl font-black tracking-tighter uppercase text-ink hover:text-crimson transition-colors leading-none py-1 transform group-hover:scale-[1.005]">
            THE DAILY VERIFIER
          </h1>

          <div className="font-headline italic text-xs sm:text-base md:text-lg text-ink/90 mt-1 max-w-xl mx-auto border-t border-ink/20 pt-1">
            Powered by Artificial Intelligence &nbsp;|&nbsp; Separating Fact from Fiction Since 2026
          </div>
        </div>

        {/* Right Special Notice Box */}
        <div className="hidden lg:flex flex-col justify-center border border-ink p-2.5 text-center text-xs font-typewriter col-span-3 bg-parchment-light shadow-[2px_2px_0px_0px_#2C2A29]">
          <div className="font-bold border-b border-ink/40 pb-1 mb-1 tracking-wider text-crimson">
            SPECIAL TELEGRAPH NOTICE
          </div>
          <div className="text-[11px] leading-tight mb-1 text-ink/90">
            <strong>PRICE:</strong> TWO CENTS &nbsp;|&nbsp; <strong>RELIABILITY:</strong> HIGH
          </div>
          <div className="text-[10px] leading-snug text-ink/80">
            Submit any article or rumor via the Tip Line below for instant AI forensic RAG analysis.
          </div>
        </div>
      </div>

      {/* Bottom Classic Date Bar & Double Divider */}
      <div className="newspaper-double-border-y py-1.5 my-2 flex flex-col sm:flex-row items-center justify-between text-xs sm:text-sm font-typewriter uppercase tracking-wider text-ink font-bold bg-parchment-dark px-3">
        <div className="flex items-center gap-2">
          <Newspaper className="w-4 h-4 text-crimson" />
          <span>FRONT PAGE ISSUE &nbsp;|&nbsp; {formattedDate}</span>
        </div>
        <div className="flex items-center gap-4 text-xs mt-1 sm:mt-0">
          <span className="text-forest flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5" /> FORENSIC VERIFICATION ENGINE
          </span>
          <span className="text-ink/60 hidden md:inline">|</span>
          <span className="hidden md:flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-700" /> NEURAL RAG GROUNDING
          </span>
        </div>
      </div>
    </header>
  );
}
