/**
 * RoiSimulatorModal.jsx - #E8F5BD Cream Pastel Territory ROI Simulator
 */

import React, { useState, useEffect } from 'react';
import {
  X,
  SlidersHorizontal,
  BarChart3,
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';

const formatCurrency = (val) => {
  if (val === undefined || val === null) return '$0';
  if (val >= 1000000) return `$${(val / 1000000).toFixed(2)}M`;
  if (val >= 1000) return `$${(val / 1000).toFixed(0)}K`;
  return `$${val.toLocaleString()}`;
};

export default function RoiSimulatorModal({ isOpen, onClose }) {
  const [conversionRate, setConversionRate] = useState(15);
  const [targetTier, setTargetTier] = useState('Tier 1');
  const [loading, setLoading] = useState(false);
  const [simulationData, setSimulationData] = useState(null);

  const runSimulation = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/territory/simulate-roi', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ conversionRate, targetTier }),
      });
      const data = await res.json();
      if (data.success) {
        setSimulationData(data);
      }
    } catch (err) {
      console.error('Error running ROI simulation:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      runSimulation();
    }
  }, [isOpen, conversionRate, targetTier]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#1A2E05]/40 backdrop-blur-sm flex items-center justify-center p-4 font-sans animate-fade-in">
      <div className="bg-[#E8F5BD] border border-[#CBDD8B] rounded-2xl shadow-2xl w-full max-w-3xl overflow-hidden flex flex-col my-8">
        
        {/* Modal Header */}
        <div className="p-6 border-b border-[#CBDD8B] bg-[#F4FCD9] flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#1A2E05] text-white flex items-center justify-center">
              <SlidersHorizontal className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-black text-[#1A2E05]">Territory ROI & Revenue Lift Simulator</h3>
              <p className="text-xs text-[#2A4A0A] font-bold">Interactive Conversion Scenario Planning Tool</p>
            </div>
          </div>

          <button onClick={onClose} className="p-2 rounded-xl bg-[#CBDD8B] hover:bg-[#B4CB6E] text-[#1A2E05] transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 bg-[#E8F5BD]">
          
          {/* Controls Bar */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 p-5 rounded-2xl bg-[#F4FCD9] border border-[#CBDD8B] shadow-sm">
            {/* Conversion Rate Slider */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-extrabold uppercase text-[#1A2E05] tracking-wider">Target Conversion Rate</span>
                <span className="font-mono font-black text-[#1A2E05] text-base">{conversionRate}%</span>
              </div>
              <input
                type="range"
                min="1"
                max="50"
                value={conversionRate}
                onChange={(e) => setConversionRate(Number(e.target.value))}
                className="w-full h-2 bg-[#CBDD8B] rounded-lg appearance-none cursor-pointer accent-[#1A2E05]"
              />
              <div className="flex justify-between text-[10px] text-[#2A4A0A] font-mono font-bold">
                <span>1% (Conservative)</span>
                <span>25% (Target)</span>
                <span>50% (Aggressive)</span>
              </div>
            </div>

            {/* Target Tier Selection */}
            <div className="space-y-2">
              <span className="text-xs font-extrabold uppercase text-[#1A2E05] tracking-wider block">Target Lead Tier</span>
              <div className="grid grid-cols-3 gap-2 text-xs">
                {['Tier 1', 'Tier 2', 'All'].map((t) => (
                  <button
                    key={t}
                    onClick={() => setTargetTier(t)}
                    className={`py-2 px-3 rounded-xl font-bold transition border ${
                      targetTier === t
                        ? 'bg-[#1A2E05] text-white border-[#0F1C02] font-black'
                        : 'bg-[#CBDD8B] text-[#1A2E05] border-[#B4CB6E] hover:bg-[#B4CB6E]'
                    }`}
                  >
                    {t === 'Tier 1' ? 'Tier 1 (>80)' : t === 'Tier 2' ? 'Tier 2 (50-80)' : 'All Tiers'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Simulation Output Cards */}
          {simulationData && (
            <div className="grid grid-cols-3 gap-3">
              <div className="p-4 rounded-2xl bg-[#C1E995] border border-[#99D15D] space-y-1 shadow-sm">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#0F1C02]">Projected Revenue Lift</span>
                <p className="text-2xl font-black text-[#0F1C02] font-mono">
                  {formatCurrency(simulationData.projected_revenue_lift)}
                </p>
                <p className="text-[11px] text-[#1A2E05] font-bold">Annual financial expansion</p>
              </div>

              <div className="p-4 rounded-2xl bg-[#F4FCD9] border border-[#CBDD8B] space-y-1 shadow-sm">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#2A4A0A]">Prescriptions Won</span>
                <p className="text-2xl font-black text-[#1A2E05] font-mono">
                  +{simulationData.projected_rx_claims_won.toLocaleString()}
                </p>
                <p className="text-[11px] text-[#2A4A0A]">Additional Rx claims/year</p>
              </div>

              <div className="p-4 rounded-2xl bg-[#F4FCD9] border border-[#CBDD8B] space-y-1 shadow-sm">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#2A4A0A]">Doctors Converted</span>
                <p className="text-2xl font-black text-[#1A2E05] font-mono">
                  {simulationData.converted_doctor_count} <span className="text-xs font-normal text-[#2A4A0A]">/ {simulationData.target_doctor_count}</span>
                </p>
                <p className="text-[11px] text-[#2A4A0A]">At {conversionRate}% conversion rate</p>
              </div>
            </div>
          )}

          {/* Recharts Specialty Revenue Lift Breakdown */}
          {simulationData?.specialty_breakdown?.length > 0 && (
            <div className="p-5 rounded-2xl bg-[#F4FCD9] border border-[#CBDD8B] space-y-3 shadow-sm">
              <h4 className="text-xs font-black uppercase text-[#1A2E05] tracking-wider flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-[#1A2E05]" /> Projected Revenue Lift by Specialty ($ Thousands)
              </h4>

              <div className="h-56 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={simulationData.specialty_breakdown} margin={{ top: 10, right: 15, left: 10, bottom: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#CBDD8B" />
                    <XAxis dataKey="specialty" stroke="#1A2E05" fontSize={11} />
                    <YAxis stroke="#1A2E05" fontSize={11} tickFormatter={(v) => `$${v}k`} />
                    <Tooltip formatter={(value) => [`$${value}k`, 'Projected Lift']} />
                    <Bar dataKey="lift_thousands" name="Revenue Lift ($k)" fill="#1A2E05" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-[#CBDD8B] bg-[#F4FCD9] flex items-center justify-between text-xs text-[#2A4A0A]">
          <span className="text-[11px] text-[#2A4A0A] font-bold">PharmaTarget Financial Modeling Suite</span>
          <button onClick={onClose} className="btn-electric-teal px-5 py-2 rounded-xl text-white font-bold transition">
            Close Simulator
          </button>
        </div>
      </div>
    </div>
  );
}
