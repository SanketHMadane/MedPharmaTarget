/**
 * BattlecardDrawer.jsx - The Field Consultant Hub Slide-Out Drawer
 * 
 * #E8F5BD Cream Pastel Executive Side Panel
 */

import React, { useState, useEffect } from 'react';
import {
  X,
  BrainCircuit,
  Sparkles,
  Target,
  MessageSquare,
  ShieldAlert,
  Copy,
  Check,
  Stethoscope,
  MapPin,
  RefreshCw,
  Printer,
  Cpu,
} from 'lucide-react';

const formatCurrency = (val) => {
  if (val === undefined || val === null) return '$0';
  if (val >= 1000000) return `$${(val / 1000000).toFixed(2)}M`;
  if (val >= 1000) return `$${(val / 1000).toFixed(0)}K`;
  return `$${val.toLocaleString()}`;
};

function FormattedText({ text }) {
  if (!text) return null;
  const cleaned = text.replace(/\*\*\*/g, '').replace(/###/g, '');
  const parts = cleaned.split(/\*\*/);

  return (
    <span>
      {parts.map((part, index) => {
        if (index % 2 === 1) {
          return (
            <strong key={index} className="font-black text-[#0F1C02]">
              {part}
            </strong>
          );
        }
        return <span key={index}>{part}</span>;
      })}
    </span>
  );
}

function ProcessedBattlecardContent({ rawText }) {
  if (!rawText) return null;

  const lines = rawText.split('\n');
  const sections = [];
  let currentSection = { title: '1. Opportunity Analysis', icon: Target, color: 'blue', content: [] };

  lines.forEach((line) => {
    const trimmed = line.trim();
    if (!trimmed) return;

    if (
      trimmed.includes('Opportunity Analysis') ||
      trimmed.includes('1. Opportunity') ||
      trimmed.includes('### 1')
    ) {
      if (currentSection.content.length > 0) sections.push(currentSection);
      currentSection = { title: '1. Opportunity Analysis', icon: Target, color: 'blue', content: [] };
    } else if (
      trimmed.includes('Customized Talk Tracks') ||
      trimmed.includes('2. Customized Talk') ||
      trimmed.includes('2. Talk Tracks') ||
      trimmed.includes('### 2')
    ) {
      if (currentSection.content.length > 0) sections.push(currentSection);
      currentSection = { title: '2. Customized Talk Tracks', icon: MessageSquare, color: 'indigo', content: [] };
    } else if (
      trimmed.includes('Potential Objections') ||
      trimmed.includes('3. Potential Objections') ||
      trimmed.includes('3. Objections') ||
      trimmed.includes('### 3')
    ) {
      if (currentSection.content.length > 0) sections.push(currentSection);
      currentSection = { title: '3. Potential Objections & Responses', icon: ShieldAlert, color: 'rose', content: [] };
    } else {
      currentSection.content.push(trimmed);
    }
  });

  if (currentSection.content.length > 0) {
    sections.push(currentSection);
  }

  if (sections.length === 0) {
    return (
      <div className="p-5 rounded-2xl bg-[#F4FCD9] border border-[#CBDD8B] text-xs text-[#1A2E05] leading-relaxed shadow-sm">
        <FormattedText text={rawText} />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {sections.map((sec, idx) => {
        const Icon = sec.icon;

        return (
          <div
            key={idx}
            className="p-5 rounded-2xl bg-[#F4FCD9] border border-[#CBDD8B] space-y-3 shadow-sm"
          >
            <h4 className="text-xs font-black uppercase tracking-wider flex items-center gap-2 text-[#1A2E05]">
              <Icon className="w-4 h-4" /> {sec.title}
            </h4>

            <div className="space-y-2.5 text-xs text-[#1A2E05] leading-relaxed font-bold">
              {sec.content.map((lineText, lineIdx) => {
                const isBullet = lineText.startsWith('*') || lineText.startsWith('-') || lineText.startsWith('•');
                const cleanLine = lineText.replace(/^[\*\-\•]\s*/, '');

                if (isBullet) {
                  return (
                    <div
                      key={lineIdx}
                      className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#CBDD8B]/70 border border-[#B4CB6E]"
                    >
                      <span className="w-2 h-2 rounded-full bg-[#1A2E05] shrink-0 mt-1.5" />
                      <div className="leading-relaxed font-black text-[#1A2E05]">
                        <FormattedText text={cleanLine} />
                      </div>
                    </div>
                  );
                }

                return (
                  <p key={lineIdx} className="leading-relaxed font-bold text-[#1A2E05]">
                    <FormattedText text={cleanLine} />
                  </p>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default function BattlecardDrawer({ doctor, onClose }) {
  const [loading, setLoading] = useState(false);
  const [battlecardData, setBattlecardData] = useState(null);
  const [selectedModel, setSelectedModel] = useState('llama3-70b');
  const [copiedNpi, setCopiedNpi] = useState(false);
  const [copiedCard, setCopiedCard] = useState(false);

  useEffect(() => {
    setBattlecardData(null);
  }, [doctor]);

  if (!doctor) return null;

  const score = doctor.lead_score || 85;
  const tier = doctor.lead_tier || 'Tier 1';
  const tierColor = doctor.tier_color || 'teal';
  const costPerRx = doctor.avg_cost_per_rx || (doctor.total_prescriptions ? (doctor.total_drug_cost / doctor.total_prescriptions).toFixed(2) : '150.00');

  const handleGenerateBattlecard = async (modelToUse = selectedModel) => {
    setLoading(true);
    setCopiedCard(false);
    try {
      const res = await fetch(`/api/battlecard/${doctor.npi}?model=${modelToUse}`);
      const data = await res.json();
      if (data.success) {
        setBattlecardData(data);
      } else {
        setBattlecardData({ battlecard_text: 'Unable to generate battlecard.' });
      }
    } catch (err) {
      console.error('Error calling battlecard API:', err);
      setBattlecardData({ battlecard_text: 'Network error calling battlecard API.' });
    } finally {
      setLoading(false);
    }
  };

  const handleCopyNpi = () => {
    navigator.clipboard.writeText(doctor.npi);
    setCopiedNpi(true);
    setTimeout(() => setCopiedNpi(false), 2000);
  };

  const handleCopyBattlecardText = () => {
    if (battlecardData?.battlecard_text) {
      const cleanText = battlecardData.battlecard_text.replace(/\*\*/g, '').replace(/###/g, '');
      navigator.clipboard.writeText(cleanText);
      setCopiedCard(true);
      setTimeout(() => setCopiedCard(false), 2000);
    }
  };

  const handlePrintDossier = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-[#1A2E05]/40 backdrop-blur-sm flex justify-end transition-opacity font-sans">
      <div className="w-full max-w-2xl bg-[#E8F5BD] border-l border-[#CBDD8B] shadow-2xl h-full flex flex-col justify-between overflow-y-auto animate-slide-in-right">
        
        {/* Drawer Header */}
        <div className="p-6 border-b border-[#CBDD8B] bg-[#F4FCD9] sticky top-0 z-10 backdrop-blur-md flex items-start justify-between shadow-sm">
          <div className="space-y-1">
            <div className="flex items-center gap-2.5">
              <span
                className={`px-3 py-1 text-xs font-black rounded-full uppercase tracking-wider ${
                  tierColor === 'teal' || tier === 'Tier 1'
                    ? 'badge-tier1-teal'
                    : tierColor === 'amber' || tier === 'Tier 2'
                    ? 'badge-tier2-amber'
                    : 'badge-tier3-gray'
                }`}
              >
                {tier} ({doctor.tier_label || 'Target'})
              </span>
              <span className="text-xs font-mono text-[#1A2E05] font-black">Score: <strong className="text-[#1A2E05] font-black">{score}/100</strong></span>
            </div>
            <h2 className="text-2xl font-black text-[#1A2E05] tracking-tight">{doctor.doctor_name}</h2>
            <div className="flex items-center gap-3 text-xs text-[#2A4A0A] pt-0.5 font-black">
              <span className="flex items-center gap-1 text-[#1A2E05]">
                <Stethoscope className="w-3.5 h-3.5" /> {doctor.specialty}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-[#2A4A0A]" /> {doctor.city}, {doctor.state}
              </span>
              <span>•</span>
              <span className="font-mono flex items-center gap-1">
                NPI: {doctor.npi}
                <button onClick={handleCopyNpi} className="hover:text-[#1A2E05] transition">
                  {copiedNpi ? <Check className="w-3.5 h-3.5 text-[#1A2E05]" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-[#CBDD8B] hover:bg-[#B4CB6E] text-[#1A2E05] transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="p-6 space-y-6 flex-1 bg-[#E8F5BD]">
          
          {/* Data Metrics Bar */}
          <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-[#F4FCD9] border border-[#CBDD8B] shadow-sm">
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-[#2A4A0A] uppercase tracking-wider">Annual Rx Claims</span>
              <p className="text-lg font-black text-[#1A2E05] font-mono">{doctor.total_prescriptions.toLocaleString()}</p>
            </div>
            <div className="space-y-1 border-l border-[#CBDD8B] pl-3">
              <span className="text-[10px] font-bold text-[#2A4A0A] uppercase tracking-wider">Total Drug Spend</span>
              <p className="text-lg font-black text-[#1A2E05] font-mono">{formatCurrency(doctor.total_drug_cost)}</p>
            </div>
            <div className="space-y-1 border-l border-[#CBDD8B] pl-3">
              <span className="text-[10px] font-bold text-[#2A4A0A] uppercase tracking-wider">Cost / Prescription</span>
              <p className="text-lg font-black text-[#1A2E05] font-mono">${costPerRx}</p>
            </div>
          </div>

          {/* Lead Scoring Formula Callout Box */}
          <div className="p-3.5 rounded-xl bg-[#F4FCD9] border border-[#CBDD8B] flex items-center justify-between text-xs font-mono shadow-sm">
            <span className="text-[#1A2E05] font-sans font-black">Scoring Algorithm:</span>
            <span className="text-[#1A2E05] font-black">
              Score ({score}/100) = (Rx Vol × 40%) + (Spend × 60%)
            </span>
          </div>

          {/* AI Model Switcher Bar */}
          <div className="p-4 rounded-2xl bg-[#F4FCD9] border border-[#CBDD8B] space-y-2.5 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase tracking-wider text-[#1A2E05] flex items-center gap-1.5">
                <Cpu className="w-4 h-4 text-[#1A2E05]" /> Select Groq AI Model Engine
              </span>
              <span className="text-[10px] font-mono text-[#1A2E05] font-black">Active Engine</span>
            </div>

            <div className="grid grid-cols-3 gap-2 text-[11px]">
              {[
                { id: 'llama3-70b', name: 'Llama 3.3 (70B)', desc: 'Strategic & Deep' },
                { id: 'mixtral', name: 'Mixtral 8x7B', desc: 'High Throughput' },
                { id: 'llama3-8b', name: 'Llama 3.1 (8B)', desc: 'Instant Summary' },
              ].map((m) => (
                <button
                  key={m.id}
                  onClick={() => {
                    setSelectedModel(m.id);
                    if (battlecardData) handleGenerateBattlecard(m.id);
                  }}
                  className={`p-2.5 rounded-xl border text-left transition ${
                    selectedModel === m.id
                      ? 'bg-[#1A2E05] text-white border-[#0F1C02] font-black shadow-sm'
                      : 'bg-[#CBDD8B] text-[#1A2E05] border-[#B4CB6E] hover:bg-[#B4CB6E]'
                  }`}
                >
                  <div className="font-bold">{m.name}</div>
                  <div className={`text-[9px] font-mono mt-0.5 ${selectedModel === m.id ? 'text-[#C1E995]' : 'text-[#2A4A0A]'}`}>{m.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* AI Battlecard Trigger Button */}
          {!battlecardData && !loading && (
            <div className="p-6 rounded-2xl bg-[#F4FCD9] border border-[#CBDD8B] text-center space-y-4 shadow-sm">
              <div className="w-12 h-12 rounded-2xl bg-[#1A2E05] text-white mx-auto flex items-center justify-center">
                <BrainCircuit className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <h3 className="text-base font-black text-[#1A2E05]">Generate Field Sales Battlecard</h3>
                <p className="text-xs text-[#2A4A0A] mt-1 max-w-md mx-auto leading-relaxed font-bold">
                  Sends {doctor.doctor_name}’s metrics to Groq AI to generate customized talk tracks and objection rebuttals.
                </p>
              </div>
              <button
                onClick={() => handleGenerateBattlecard(selectedModel)}
                className="btn-electric-teal px-6 py-3 rounded-xl text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 mx-auto"
              >
                <Sparkles className="w-4 h-4 text-white" />
                <span>Generate Custom AI Sales Battlecard</span>
              </button>
            </div>
          )}

          {/* Loading Skeleton */}
          {loading && (
            <div className="p-6 rounded-2xl bg-[#F4FCD9] border border-[#CBDD8B] space-y-4 animate-pulse shadow-sm">
              <div className="flex items-center gap-3">
                <RefreshCw className="w-5 h-5 text-[#1A2E05] animate-spin" />
                <span className="text-xs font-bold text-[#1A2E05]">
                  Synthesizing Groq AI Battlecard for {doctor.doctor_name}...
                </span>
              </div>
              <div className="h-4 bg-[#CBDD8B] rounded w-3/4" />
              <div className="h-4 bg-[#CBDD8B] rounded w-1/2" />
              <div className="h-20 bg-[#CBDD8B] rounded" />
            </div>
          )}

          {/* Formatted Battlecard Output */}
          {battlecardData && !loading && (
            <div className="space-y-5 animate-fade-in">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#1A2E05] flex items-center gap-1.5 font-mono">
                  <Sparkles className="w-3.5 h-3.5" /> {battlecardData.provider || 'Groq Cloud AI'}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handlePrintDossier}
                    className="px-3 py-1.5 rounded-lg bg-[#CBDD8B] hover:bg-[#B4CB6E] text-[#1A2E05] text-xs font-bold flex items-center gap-1.5 border border-[#B4CB6E] shadow-sm transition"
                  >
                    <Printer className="w-3.5 h-3.5 text-[#1A2E05]" /> Print / Save PDF
                  </button>
                  <button
                    onClick={handleCopyBattlecardText}
                    className="px-3 py-1.5 rounded-lg bg-[#CBDD8B] hover:bg-[#B4CB6E] text-[#1A2E05] text-xs font-bold flex items-center gap-1.5 border border-[#B4CB6E] shadow-sm transition"
                  >
                    {copiedCard ? <Check className="w-3.5 h-3.5 text-[#1A2E05]" /> : <Copy className="w-3.5 h-3.5 text-[#1A2E05]" />}
                    <span>{copiedCard ? 'Copied' : 'Copy Text'}</span>
                  </button>
                </div>
              </div>

              <ProcessedBattlecardContent rawText={battlecardData.battlecard_text} />
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="p-4 border-t border-[#CBDD8B] bg-[#F4FCD9] flex items-center justify-between text-xs text-[#2A4A0A] sticky bottom-0 z-10 shadow-sm">
          <span className="text-[11px] text-[#2A4A0A] font-black">PharmaTarget Intelligence Suite</span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-[#CBDD8B] hover:bg-[#B4CB6E] text-[#1A2E05] font-black transition"
          >
            Close Panel
          </button>
        </div>
      </div>
    </div>
  );
}
