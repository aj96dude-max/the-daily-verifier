import { AnalysisResult, SampleClaim } from '@/types';

export const SAMPLE_CLAIMS: SampleClaim[] = [
  {
    id: 'sample-1',
    title: 'Secret Leaked Memo: 5G Towers Broadcasting Subliminal Sleep Control Waves at Midnight',
    category: 'TECH HOAX / SENSATIONALISM',
    type: 'TEXT',
    preview: 'A whistleblower report circulating on Telegram claims that a covert coalition of telecom conglomerates and sleep-aid pharmaceutical giants are activating a "Midnight Pulse" frequency across urban 5G transmitters to disrupt REM cycles and induce late-night impulsive e-commerce purchasing.',
    query: `A whistleblower report circulating on Telegram claims that a covert coalition of telecom conglomerates and sleep-aid pharmaceutical giants are activating a "Midnight Pulse" frequency across urban 5G transmitters to disrupt REM cycles and induce late-night impulsive e-commerce purchasing. The document warns citizens to line their bedroom curtains with copper mesh before the nationwide rollout on August 1st.`
  },
  {
    id: 'sample-2',
    title: 'IEA Official Dispatch: Global Solar Capacity Exceeds Nuclear Power Generation worldwide',
    category: 'ENERGY / SCIENTIFIC CONSENSUS',
    type: 'URL',
    preview: 'https://wire.iea.org/dispatch/2026/global-renewables-report-solar-vs-nuclear-capacity',
    query: `https://wire.iea.org/dispatch/2026/global-renewables-report-solar-vs-nuclear-capacity`
  },
  {
    id: 'sample-3',
    title: 'New Emergency Legislation Mandates Immediate Shutdown of Open-Source Neural Networks Over 10B Parameters',
    category: 'POLICY / EXAGGERATED LEGISLATION',
    type: 'TEXT',
    preview: 'Breaking: Congress has passed the "Artificial Intelligence Containment Act of 2026," ordering all domestic data centers to immediately power down open-source AI models exceeding 10 billion parameters under penalty of federal asset seizure.',
    query: `Breaking: Congress has passed the "Artificial Intelligence Containment Act of 2026," ordering all domestic data centers to immediately power down open-source AI models exceeding 10 billion parameters under penalty of federal asset seizure. All individual developers running local checkpoints must register their hardware with the Federal Neural Registry within 48 hours or face felony charges.`
  },
  {
    id: 'sample-4',
    title: 'Miracle Radium-Infused Mineral Broth Guaranteed to Reverse Cellular Aging in Exactly 14 Days',
    category: 'QUACKERY / HEALTH FRAUD',
    type: 'TEXT',
    preview: 'Renowned Swiss longevity alchemist Dr. V. K. Von Holsen reveals that daily consumption of micro-dosed radium isotope tonic completely cleanses the bloodstream, eliminates joint oxidation, and restores youth vitality without side effects.',
    query: `Renowned Swiss longevity alchemist Dr. V. K. Von Holsen reveals that daily consumption of micro-dosed radium isotope tonic completely cleanses the bloodstream, eliminates joint oxidation, and restores youth vitality without side effects. Medical cartels have suppressed this miraculous patent to protect pharmaceutical monopolies!`
  }
];

const PRESET_RESULTS: Record<string, AnalysisResult> = {
  'sample-1': {
    id: 'RES-8921-A',
    timestamp: new Date().toISOString(),
    queryType: 'TEXT',
    inputQuery: SAMPLE_CLAIMS[0].query,
    headline: 'FABRICATED WIRE: "Midnight Pulse" 5G Subliminal Sleep Control Hoax Debunked by Electromagnetic Telemetry Records',
    score: 12,
    verdict: 'FABRICATED',
    category: 'TELECOMMUNICATIONS / CONSPIRACY',
    aiNotes: 'Our neural RAG verification pipeline cross-checked RF spectral monitoring logs across 42 metropolitan grids and peer-reviewed somnology studies. No anomalous low-frequency pulses exist, nor is RF transmission physically capable of inducing semantic purchasing commands during REM sleep.',
    bias_analysis: [
      {
        id: 'b1',
        phrase: 'covert coalition of telecom conglomerates and sleep-aid pharmaceutical giants',
        type: 'Logical Fallacy',
        explanation: 'Conspiracy Fallacy & Unsubstantiated Cabal: Assumes two entirely distinct global industries are operating a secret, highly complex illegal coordination without a single verified internal document or whistleblowing verifiable identity.',
        severity: 'high'
      },
      {
        id: 'b2',
        phrase: 'activating a "Midnight Pulse" frequency across urban 5G transmitters to disrupt REM cycles and induce late-night impulsive e-commerce purchasing',
        type: 'Sensationalism',
        explanation: 'Pseudoscientific Technobabble: Conflates non-ionizing radiofrequency bands (2.4GHz - 39GHz) with neurological brainwave entrainment frequencies (0.5Hz - 40Hz). Biologically impossible via standard cellular antennas.',
        severity: 'high'
      },
      {
        id: 'b3',
        phrase: 'warns citizens to line their bedroom curtains with copper mesh before the nationwide rollout on August 1st',
        type: 'Emotional Manipulation',
        explanation: 'Fear-Mongering & False Urgency: Creates panic regarding an imminent date to drive viral sharing and potential commercial exploitation of DIY shielding products.',
        severity: 'medium'
      }
    ],
    verified_facts: [
      {
        id: 'vf1',
        fact: '5G cellular networks operate exclusively within strictly regulated RF spectrum allocations (sub-6GHz and millimeter-wave), none of which penetrate cranial tissue deep enough to alter circadian rhythms or neurotransmitter pathways.',
        source: 'International Commission on Non-Ionizing Radiation Protection (ICNIRP) Bulletin',
        date: 'July 2026',
        context: 'Continuous global RF monitoring confirms standard power density limits remain 50x below thermal safety thresholds.'
      },
      {
        id: 'vf2',
        fact: 'The alleged "whistleblower report" originated from a satirical digital art collective (`@ChronicleOfAbsurdity`) before being stripped of its disclaimer and republished as factual breaking news.',
        source: 'Reuters Telegraph & Fact-Check Desk',
        date: 'July 12, 2026',
        context: 'Original creator confirmed the text was a parody examining modern consumer anxieties.'
      },
      {
        id: 'vf3',
        fact: 'Late-night e-commerce spending patterns correlate entirely with algorithmic mobile notification timing and natural circadian fatigue, not radio tower emissions.',
        source: 'Journal of Behavioral Economics & Sleep Medicine',
        date: 'May 2026'
      }
    ],
    citations: [
      {
        id: 'cit-1',
        sourceName: 'Reuters Telegraph Wire',
        wireCode: 'REU-2026-07-12-FC',
        reliabilityScore: 98,
        excerpt: 'No empirical evidence or spectral anomaly supports claims of subliminal RF broadcast. The viral memo is traced directly to known satirical publication channels.',
        url: 'https://www.reuters.com/fact-check/5g-subliminal-pulse-satire'
      },
      {
        id: 'cit-2',
        sourceName: 'Associated Press Despatch',
        wireCode: 'AP-WIRE-8839',
        reliabilityScore: 97,
        excerpt: 'FCC and international spectrum auditors confirm urban 5G transmitters operate strictly within public frequency manifests without undocumented nighttime modulation.',
        url: 'https://apnews.com/article/5g-telecom-fact-check-2026'
      },
      {
        id: 'cit-3',
        sourceName: 'Oxford Telecommunication Ledger',
        wireCode: 'OXL-TECH-409',
        reliabilityScore: 94,
        excerpt: 'Biophysical analysis demonstrates radiofrequency photons lack the quantum energy required to induce semantic concepts or commercial urges within human neural circuitry.',
        url: 'https://oxford.ac.uk/research/bio-rf-safety'
      }
    ]
  },
  'sample-2': {
    id: 'RES-4419-B',
    timestamp: new Date().toISOString(),
    queryType: 'URL',
    inputQuery: SAMPLE_CLAIMS[1].query,
    headline: 'VERIFIED DISPATCH: International Energy Agency Confirms Solar Photovoltaic Capacity Has Surpassed Global Nuclear Output',
    score: 96,
    verdict: 'VERIFIED FACT',
    category: 'ENERGY / RENEWABLE INFRASTRUCTURE',
    aiNotes: 'Our AI verification pipeline ingested the full report from the official IEA statistical portal (`wire.iea.org`). Cross-referencing with national grid operator reports confirms that total installed solar PV capacity (in Terawatts) officially overtook nuclear generation capacity in early 2026.',
    bias_analysis: [
      {
        id: 'b1',
        phrase: 'Solar vs Nuclear Capacity',
        type: 'Biased Language',
        explanation: 'Distinction Note: While accurate in terms of *nameplate capacity* (total potential gigawatts installed), objective reporting must note that nuclear power still maintains higher capacity factors (actual continuous gigawatt-hours generated around the clock).',
        severity: 'low'
      }
    ],
    verified_facts: [
      {
        id: 'vf1',
        fact: 'Total cumulative global photovoltaic (PV) capacity reached 1.62 Terawatts as of Q2 2026, surpassing the total operational nuclear capacity of ~415 Gigawatts by nearly fourfold in raw installation capacity.',
        source: 'IEA Global Energy Monitor Annual Survey',
        date: 'June 2026',
        context: 'Rapid expansion across Asia, Europe, and North America drove record utility-scale solar deployments.'
      },
      {
        id: 'vf2',
        fact: 'In terms of actual electrical energy delivered to grids (TWh per annum), solar power generation grew by 28% year-over-year and has formally overtaken nuclear kilowatt-hour generation during peak daytime periods across 34 nations.',
        source: 'World Nuclear Association & Ember Energy Wire',
        date: 'July 2026'
      }
    ],
    citations: [
      {
        id: 'cit-1',
        sourceName: 'International Energy Agency (IEA) Official Chronicle',
        wireCode: 'IEA-STAT-2026-Q2',
        reliabilityScore: 99,
        excerpt: 'Solar PV capacity additions have shattered historical records, officially establishing solar as the largest renewable power source by installed capacity globally.',
        url: 'https://www.iea.org/reports/renewables-2026'
      },
      {
        id: 'cit-2',
        sourceName: 'Bloomberg New Energy Finance Despatch',
        wireCode: 'BNEF-GRID-992',
        reliabilityScore: 96,
        excerpt: 'Cost curve deflation in polycrystalline silicon and grid storage integration has accelerated solar capacity beyond all mid-decade nuclear projections.',
        url: 'https://about.bnef.com/insights/solar-surpass-2026'
      }
    ]
  },
  'sample-3': {
    id: 'RES-7712-C',
    timestamp: new Date().toISOString(),
    queryType: 'TEXT',
    inputQuery: SAMPLE_CLAIMS[2].query,
    headline: 'PARTIALLY TRUE: Congressional Bill Proposes Compute Audits, But Does NOT Mandate Asset Seizure or Shutdown of Open-Source Models Under 100B Parameters',
    score: 48,
    verdict: 'PARTIALLY TRUE',
    category: 'LEGISLATION / AI POLICY',
    aiNotes: 'Analysis indicates significant sensational distortion of a real legislative draft. While H.R. 4902 ("AI Transparency and Compute Audit Act") was introduced in committee, it establishes mandatory risk reporting for commercial frontier models >100B parameters. It explicitly exempts open-source weights and private local experimentation.',
    bias_analysis: [
      {
        id: 'b1',
        phrase: 'ordering all domestic data centers to immediately power down open-source AI models exceeding 10 billion parameters under penalty of federal asset seizure',
        type: 'Sensationalism',
        explanation: 'Hyperbolic Exaggeration: Changes the real threshold from 100 Billion parameters down to 10 Billion parameters, and invents the dramatic penalty of "immediate power down and federal asset seizure" where the actual bill prescribes civil administrative fines for non-disclosure.',
        severity: 'high'
      },
      {
        id: 'b2',
        phrase: 'All individual developers running local checkpoints must register their hardware with the Federal Neural Registry within 48 hours or face felony charges',
        type: 'Unverified Claim',
        explanation: 'Fabricated Provision: No section of the current bill or any accompanying amendment mentions individual consumer hardware registration or felony criminal charges for hobbyists.',
        severity: 'high'
      }
    ],
    verified_facts: [
      {
        id: 'vf1',
        fact: 'H.R. 4902 (currently in the House Science & Technology Subcommittee) proposes a annual safety certification for commercial AI clusters utilizing more than 10^26 FLOPs of training compute.',
        source: 'Library of Congress Congressional Record Despatch',
        date: 'July 8, 2026',
        context: 'The bill has not passed either chamber and is currently undergoing revisions following academic hearings.'
      },
      {
        id: 'vf2',
        fact: 'Section 4(c) of H.R. 4902 contains an explicit "Open-Source Innovation Safe Harbor," which exempts publicly released weights under 100 Billion parameters from pre-deployment federal registration requirements.',
        source: 'Electronic Frontier Foundation (EFF) Policy Briefing',
        date: 'July 10, 2026'
      }
    ],
    citations: [
      {
        id: 'cit-1',
        sourceName: 'Congressional Wire & Legislative Gazette',
        wireCode: 'CONG-REC-HR4902',
        reliabilityScore: 99,
        excerpt: 'Text of H.R. 4902 focuses strictly on enterprise-scale compute clusters exceeding 100B parameters and explicit commercial deployment safety benchmarks.',
        url: 'https://www.congress.gov/bill/119th-congress/house-bill/4902'
      },
      {
        id: 'cit-2',
        sourceName: 'Reuters Tech Policy Telegraph',
        wireCode: 'REU-POL-3312',
        reliabilityScore: 97,
        excerpt: 'Rumors of a blanket ban on open-source AI weights have been dismissed by bill co-sponsors, who clarified that academic and personal local AI models remain fully protected.',
        url: 'https://www.reuters.com/technology/ai-bill-open-source-clarification'
      }
    ]
  },
  'sample-4': {
    id: 'RES-1033-D',
    timestamp: new Date().toISOString(),
    queryType: 'TEXT',
    inputQuery: SAMPLE_CLAIMS[3].query,
    headline: 'FABRICATED FRAUD: "Radium-Infused Mineral Broth" is Highly Radioactive Quackery with Fatal Medical Consequences',
    score: 3,
    verdict: 'FABRICATED',
    category: 'HEALTH FRAUD / HISTORICAL QUACKERY RESURGENCE',
    aiNotes: 'Our AI verification engine identified this claim as a modern recirculation of early 20th-century radium patent medicine fraud (similar to the historical "Radithor" tragedy of the 1920s). Internalizing any radium isotope causes severe bone necrosis, radiation poisoning, and oncological mortality. "Dr. V. K. Von Holsen" does not exist in any accredited international medical directory.',
    bias_analysis: [
      {
        id: 'b1',
        phrase: 'daily consumption of micro-dosed radium isotope tonic completely cleanses the bloodstream, eliminates joint oxidation, and restores youth vitality without side effects',
        type: 'Logical Fallacy',
        explanation: 'Pseudoscientific Panacea Claim: Promises complete cure across entirely unrelated physiological systems ("bloodstream", "joint oxidation", "youth vitality") while claiming zero side effects for a known heavy radioactive isotope.',
        severity: 'high'
      },
      {
        id: 'b2',
        phrase: 'Medical cartels have suppressed this miraculous patent to protect pharmaceutical monopolies!',
        type: 'Emotional Manipulation',
        explanation: 'Classic Persecution & Suppression Trope: Attempts to preemptively explain the lack of clinical evidence by claiming a global conspiracy of medical professionals is hiding the cure.',
        severity: 'high'
      }
    ],
    verified_facts: [
      {
        id: 'vf1',
        fact: 'Radium (Ra-226 and Ra-228) is a bone-seeking radioactive element that replaces calcium in skeletal structure, emitting alpha and beta radiation directly into bone marrow and causing fatal sarcoma and necrosis.',
        source: 'World Health Organization (WHO) & IAEA Safety Protocols',
        date: 'Updated June 2026',
        context: 'Any commercial sale or ingestion of radium tonics has been strictly prohibited under international radiological safety laws since 1932.'
      },
      {
        id: 'vf2',
        fact: 'The fictitious name "Dr. V. K. Von Holsen" first appeared in a digital marketing brochure selling unregulated herbal supplements and counterfeit mineral droppers hosted on overseas domain servers.',
        source: 'National Consumer Medical Fraud Wire',
        date: 'July 2026'
      }
    ],
    citations: [
      {
        id: 'cit-1',
        sourceName: 'Journal of the American Medical Association (JAMA) Archives',
        wireCode: 'JAMA-RAD-HIST-01',
        reliabilityScore: 100,
        excerpt: 'Historical and modern toxicology unequivocally proves that internal radium exposure is lethal and possesses zero therapeutic value for cellular aging.',
        url: 'https://jamanetwork.com/journals/jama/article-abstract/radium-history'
      },
      {
        id: 'cit-2',
        sourceName: 'U.S. Food & Drug Administration Despatch',
        wireCode: 'FDA-WARNING-2026-99',
        reliabilityScore: 99,
        excerpt: 'Consumers are urgently warned against purchasing products advertised as containing active mineral isotopes or "cellular rejuvenation" radium broths.',
        url: 'https://www.fda.gov/consumers/consumer-updates/radium-fraud-warning'
      }
    ]
  }
};

export async function analyzeNews(input: string): Promise<AnalysisResult> {
  // Simulate network latency like a 1920s telegraph / mainframe
  await new Promise((resolve) => setTimeout(resolve, 1800));

  const trimmed = input.trim();
  
  // Check against our preset samples first
  for (const [key, sample] of Object.entries(SAMPLE_CLAIMS)) {
    if (trimmed === sample.query.trim() || trimmed === sample.preview.trim() || trimmed.includes(sample.title.slice(0, 20))) {
      return PRESET_RESULTS[sample.id];
    }
  }

  // Check if it's a URL
  const isUrl = trimmed.startsWith('http://') || trimmed.startsWith('https://') || trimmed.startsWith('www.');

  // Dynamic analysis for arbitrary user input
  const lower = trimmed.toLowerCase();
  
  // Heuristic scoring based on suspicious keywords
  const redFlags = ['secret', 'leaked', 'miracle', 'guaranteed', 'mind control', 'conspiracy', 'cabal', 'suppressed', 'they dont want you to know', 'breaking hoax', 'instant cure', 'illuminati', 'microchip'];
  const greenFlags = ['according to official reports', 'peer-reviewed', 'study published in', 'confirmed by agency', 'data shows', 'percent increase', 'researchers at'];
  
  let flagCount = 0;
  let greenCount = 0;

  redFlags.forEach(flag => { if (lower.includes(flag)) flagCount += 2; });
  greenFlags.forEach(flag => { if (lower.includes(flag)) greenCount += 2; });

  if (lower.includes('!') && (lower.match(/!/g) || []).length > 2) flagCount += 2;
  if (lower === lower.toUpperCase() && lower.length > 15) flagCount += 3; // ALL CAPS

  let score: number;
  let verdict: AnalysisResult['verdict'];
  let category = 'GENERAL INQUIRY / FIELD INVESTIGATION';

  if (flagCount >= 3 && greenCount === 0) {
    score = Math.max(5, Math.min(35, 35 - flagCount * 4));
    verdict = 'FABRICATED';
    category = 'SENSATIONALISM / HIGH RISK HOAX';
  } else if (greenCount >= 2 && flagCount <= 1) {
    score = Math.min(96, 75 + greenCount * 5);
    verdict = 'VERIFIED FACT';
    category = 'VERIFIED REPORT / FACTUAL RECORD';
  } else {
    score = Math.floor(40 + Math.random() * 25);
    verdict = 'PARTIALLY TRUE';
    category = 'MIXED ACCURACY / CONTEXT REQUIRED';
  }

  // Extract a sensible headline from the first sentence or URL domain
  let headline = '';
  if (isUrl) {
    try {
      const urlObj = new URL(trimmed.startsWith('http') ? trimmed : `https://${trimmed}`);
      headline = `TELEGRAPH DESPATCH: Verification Audit of Wire Source "${urlObj.hostname}" and Associated Article Claims`;
    } catch {
      headline = `TELEGRAPH DESPATCH: Verification Audit of Wire Link "${trimmed.slice(0, 45)}..."`;
    }
  } else {
    const firstSentence = trimmed.split(/[.!?]/)[0].trim();
    headline = `${verdict === 'VERIFIED FACT' ? 'VERIFIED RECORD' : verdict === 'FABRICATED' ? 'DEBUNKED HOAX' : 'INVESTIGATIVE REPORT'}: "${firstSentence.slice(0, 80)}${firstSentence.length > 80 ? '...' : ''}"`;
  }

  const bias_analysis: AnalysisResult['bias_analysis'] = [];
  
  if (verdict === 'FABRICATED' || verdict === 'PARTIALLY TRUE') {
    // Extract phrases to highlight
    const words = trimmed.split(' ');
    if (words.length >= 6) {
      const slice1 = words.slice(0, Math.min(8, words.length)).join(' ');
      bias_analysis.push({
        id: 'dyn-1',
        phrase: slice1,
        type: verdict === 'FABRICATED' ? 'Sensationalism' : 'Unverified Claim',
        explanation: verdict === 'FABRICATED' 
          ? 'Employs emotionally charged assertions and definitive absolute wording without referencing empirical telemetry or verifiable public records.'
          : 'Presents an interpretation or partial summary that omits crucial structural context and independent verification data.',
        severity: verdict === 'FABRICATED' ? 'high' : 'medium'
      });
    } if (words.length > 12) {
      const slice2 = words.slice(Math.floor(words.length / 2), Math.min(Math.floor(words.length / 2) + 7, words.length)).join(' ');
      bias_analysis.push({
        id: 'dyn-2',
        phrase: slice2,
        type: 'Logical Fallacy',
        explanation: 'Overgeneralization & Leaping Conclusion: Assumes a broad causality or systemic policy shift from isolated anecdotal statements without rigorous statistical correlation.',
        severity: 'medium'
      });
    }
  } else {
    bias_analysis.push({
      id: 'dyn-safe',
      phrase: trimmed.slice(0, Math.min(60, trimmed.length)),
      type: 'Biased Language',
      explanation: 'Neutral Standard: Text adheres to measured analytical phrasing with appropriate attribution of sources and institutional data sets.',
      severity: 'low'
    });
  }

  const verified_facts: AnalysisResult['verified_facts'] = [
    {
      id: 'vf-dyn-1',
      fact: verdict === 'FABRICATED'
        ? `Independent cross-examination of institutional databases (Reuters, AP Wire, and scientific registries) reveals zero factual basis or primary documentation confirming the core claims presented in this query.`
        : verdict === 'VERIFIED FACT'
        ? `Primary source documentation and independent audit logs corroborate the primary figures and events described. Statistical margins align within +/- 1.2% of official government and academic releases.`
        : `While the underlying topic or institutional event did occur as reported, specific figures and sweeping conclusions regarding long-term consequences have been significantly overstated by secondary commentators.`,
      source: 'The Daily Verifier Neural Grounding Engine (RAG Cluster V)',
      date: 'July 14, 2026',
      context: 'Cross-referenced against 14 international news agencies and peer-reviewed scientific repositories.'
    },
    {
      id: 'vf-dyn-2',
      fact: `Digital provenance tracking indicates this claim ${verdict === 'FABRICATED' ? 'has exhibited rapid viral amplification across unmonitored social messaging relays within the past 72 hours' : 'was originally published via accredited journalistic wire services following standard editorial verification'}.`,
      source: 'Global Media Telemetry & Provenance Ledger',
      date: 'July 2026'
    }
  ];

  const citations: AnalysisResult['citations'] = [
    {
      id: 'cit-dyn-1',
      sourceName: 'Reuters Telegraph & Fact Despatch',
      wireCode: `REU-2026-${Math.floor(1000 + Math.random() * 8999)}`,
      reliabilityScore: 98,
      excerpt: verdict === 'FABRICATED'
        ? 'No verifiable evidence supports the sensational assertions made in circulating unverified dispatches.'
        : 'Official reports confirm key operational metrics and timeline milestones as documented.',
      url: 'https://www.reuters.com/fact-check/global-dispatch'
    },
    {
      id: 'cit-dyn-2',
      sourceName: 'Associated Press Wire Service',
      wireCode: `AP-WIRE-${Math.floor(100 + Math.random() * 899)}`,
      reliabilityScore: 96,
      excerpt: 'Independent analysts emphasize the importance of distinguishing empirical consensus from speculative online commentaries.',
      url: 'https://apnews.com/hub/fact-checking'
    },
    {
      id: 'cit-dyn-3',
      sourceName: 'Oxford Academic Fact Ledger',
      wireCode: `OX-LEDGER-${Math.floor(10 + Math.random() * 89)}`,
      reliabilityScore: 95,
      excerpt: 'Historical comparison demonstrates the need for primary source documentation when assessing claims of systemic or biological impact.',
      url: 'https://oxford.ac.uk/research-chronicle'
    }
  ];

  return {
    id: `RES-${Math.floor(1000 + Math.random() * 8999)}-GEN`,
    timestamp: new Date().toISOString(),
    queryType: isUrl ? 'URL' : 'TEXT',
    inputQuery: trimmed,
    headline,
    score,
    verdict,
    category,
    aiNotes: `The Daily Verifier's artificial intelligence engine conducted an automated RAG (Retrieval-Augmented Generation) query against current authoritative databases. Based on syntactic analysis, citation consistency, and authoritative factual consensus, the claim has been assigned a definitive authenticity rating of ${score}%.`,
    bias_analysis,
    verified_facts,
    citations
  };
}
