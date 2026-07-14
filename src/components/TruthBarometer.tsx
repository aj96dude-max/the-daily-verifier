import React from 'react';
import { AnalysisResult } from '@/types';
import { Gauge, ShieldAlert, CheckCircle2, AlertTriangle, Cpu, Clock, Tag } from 'lucide-react';

interface TruthBarometerProps {
  result: AnalysisResult;
}

export default function TruthBarometer({ result }: TruthBarometerProps) {
  // Calculate needle angle (-90deg for 0%, 0deg for 50%, +90deg for 100%)
  const needleAngle = -90 + (result.score / 100) * 180;

  const getVerdictTheme = (verdict: AnalysisResult['verdict']) => {
    switch (verdict) {
      case 'VERIFIED FACT':
        return {
          stampText: 'VERIFIED FACT',
          color: '#2E4D3A',
          borderColor: 'border-[#2E4D3A]',
          textColor: 'text-[#2E4D3A]',
          bgColor: 'bg-[#2E4D3A]/10',
          icon: <CheckCircle2 className="w-6 h-6 text-[#2E4D3A]" />,
          description: 'Official Telegraph Verification: High Authenticity & Consensus Record'
        };
      case 'PARTIALLY TRUE':
        return {
          stampText: 'PARTIALLY TRUE',
          color: '#B45309',
          borderColor: 'border-[#B45309]',
          textColor: 'text-[#B45309]',
          bgColor: 'bg-[#B45309]/10',
          icon: <AlertTriangle className="w-6 h-6 text-[#B45309]" />,
          description: 'Forensic Caution: Contains Fact With Exaggerated or Misleading Context'
        };
      case 'FABRICATED':
      default:
        return {
          stampText: 'FABRICATED',
          color: '#8B1E0B',
          borderColor: 'border-[#8B1E0B]',
          textColor: 'text-[#8B1E0B]',
          bgColor: 'bg-[#8B1E0B]/10',
          icon: <ShieldAlert className="w-6 h-6 text-[#8B1E0B]" />,
          description: 'High-Alert Warning: Debunked Hoax or Unsupported Fabrication'
        };
    }
  };

  const theme = getVerdictTheme(result.verdict);

  return (
    <section className="w-full newspaper-border bg-parchment p-4 md:p-6 mb-8 shadow-[4px_4px_0px_0px_#2C2A29]">
      {/* Top Barometer Metadata Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink pb-3 mb-6 text-xs font-typewriter uppercase tracking-wider">
        <div className="flex items-center gap-2">
          <span className="bg-ink text-parchment px-2 py-0.5 font-bold">
            DISPATCH ID: {result.id}
          </span>
          <span className="text-ink/80 flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" /> {new Date(result.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1 text-ink font-semibold">
            <Tag className="w-3.5 h-3.5 text-crimson" /> {result.category}
          </span>
          <span className="border-l border-ink/40 pl-3 text-ink/70 hidden sm:inline">
            QUERY TYPE: {result.queryType}
          </span>
        </div>
      </div>

      {/* Main Barometer Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left Column: Steam Gauge Authenticity Meter */}
        <div className="col-span-1 lg:col-span-5 flex flex-col items-center justify-center border border-ink p-5 bg-parchment-light shadow-inner relative">
          <div className="absolute top-2 left-2 flex items-center gap-1 font-typewriter text-[10px] text-ink/70 uppercase font-bold">
            <Gauge className="w-3.5 h-3.5 text-ink" /> Truth Barometer Gauge
          </div>

          <div className="w-48 sm:w-56 h-28 sm:h-32 relative mt-6 overflow-hidden flex flex-col items-center justify-end">
            {/* Dial Background SVG */}
            <svg className="w-full h-full absolute top-0 left-0" viewBox="0 0 200 100">
              {/* Outer Brass Ring */}
              <path d="M 15 95 A 85 85 0 0 1 185 95" fill="none" stroke="#2C2A29" strokeWidth="12" />
              
              {/* Color Zones on the Barometer */}
              {/* Red Zone (0-40%) */}
              <path d="M 21 91 A 79 79 0 0 1 65 31" fill="none" stroke="#8B1E0B" strokeWidth="6" />
              {/* Amber Zone (40-70%) */}
              <path d="M 67 29 A 79 79 0 0 1 133 29" fill="none" stroke="#B45309" strokeWidth="6" />
              {/* Green Zone (70-100%) */}
              <path d="M 135 31 A 79 79 0 0 1 179 91" fill="none" stroke="#2E4D3A" strokeWidth="6" />

              {/* Tick Marks */}
              <line x1="20" y1="95" x2="30" y2="95" stroke="#2C2A29" strokeWidth="2" />
              <line x1="49" y1="36" x2="55" y2="42" stroke="#2C2A29" strokeWidth="2" />
              <line x1="100" y1="15" x2="100" y2="25" stroke="#2C2A29" strokeWidth="2" />
              <line x1="151" y1="36" x2="145" y2="42" stroke="#2C2A29" strokeWidth="2" />
              <line x1="180" y1="95" x2="170" y2="95" stroke="#2C2A29" strokeWidth="2" />
            </svg>

            {/* Needle */}
            <div 
              className="absolute bottom-0 left-1/2 w-1.5 h-20 sm:h-24 origin-bottom transition-transform duration-1000 ease-out z-10"
              style={{ transform: `translateX(-50%) rotate(${needleAngle}deg)` }}
            >
              <div className="w-full h-full bg-ink rounded-t-full shadow-md" />
              {/* Arrow tip */}
              <div className="w-0 h-0 border-l-[6px] border-r-[6px] border-b-[10px] border-l-transparent border-r-transparent border-b-ink absolute -top-1 left-1/2 -translate-x-1/2" />
            </div>

            {/* Pivot Cap */}
            <div className="w-8 h-8 rounded-full bg-ink border-2 border-parchment absolute -bottom-4 left-1/2 -translate-x-1/2 z-20 shadow-md flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-parchment" />
            </div>

            {/* Dial Labels */}
            <span className="absolute bottom-1 left-3 font-typewriter text-[9px] font-bold text-crimson">0% HOAX</span>
            <span className="absolute top-1 left-1/2 -translate-x-1/2 font-typewriter text-[9px] font-bold text-amber-800">50%</span>
            <span className="absolute bottom-1 right-2 font-typewriter text-[9px] font-bold text-forest">100% TRUE</span>
          </div>

          <div className="mt-5 text-center">
            <div className="font-headline text-3xl sm:text-4xl font-black text-ink tracking-tight">
              {result.score}%
            </div>
            <div className="font-typewriter text-[11px] uppercase tracking-widest text-ink/80 font-bold border-t border-ink/30 pt-1 mt-1">
              AUTHENTICITY INDEX RATING
            </div>
          </div>
        </div>

        {/* Right Column: Verdict Ink Stamp & Headline */}
        <div className="col-span-1 lg:col-span-7 flex flex-col justify-between h-full">
          <div>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
              <div>
                <span className="font-typewriter text-xs uppercase tracking-widest font-bold text-ink/70 block mb-1">
                  OFFICIAL RAG VERDICT RECORD:
                </span>
                <p className="font-typewriter text-xs text-ink/90 italic">
                  {theme.description}
                </p>
              </div>

              {/* The Verdict Ink Stamp */}
              <div className="transform -rotate-3 hover:rotate-0 transition-transform self-start sm:self-auto shrink-0">
                <div 
                  className={`ink-stamp ${theme.borderColor} ${theme.textColor} ${theme.bgColor} text-xl sm:text-2xl font-black font-headline shadow-sm`}
                  style={{ color: theme.color, borderColor: theme.color }}
                >
                  {theme.stampText}
                </div>
              </div>
            </div>

            {/* Headline Display */}
            <h2 className="font-headline text-xl sm:text-2xl md:text-3xl font-bold text-ink leading-snug border-y border-ink/40 py-3 my-3">
              {result.headline}
            </h2>
          </div>

          {/* AI Neural Summary Notes Box */}
          <div className="bg-parchment-light border border-ink p-3.5 relative shadow-xs mt-2">
            <div className="flex items-center gap-1.5 font-typewriter text-xs font-bold uppercase tracking-wider text-ink/90 mb-1 border-b border-ink/20 pb-1">
              <Cpu className="w-4 h-4 text-crimson" />
              <span>AI Neural Editor&apos;s Dispatch Summary:</span>
            </div>
            <p className="font-body text-xs sm:text-sm text-ink/90 leading-relaxed italic">
              &quot;{result.aiNotes}&quot;
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
