/**
 * RoutePlannerDrawer.jsx - #E8F5BD Cream Pastel Territory Sales Route & Day-Planner
 */

import React from 'react';
import {
  X,
  Clock,
  Navigation,
  Trash2,
  BrainCircuit,
  Printer,
} from 'lucide-react';

const formatCurrency = (val) => {
  if (val === undefined || val === null) return '$0';
  if (val >= 1000000) return `$${(val / 1000000).toFixed(2)}M`;
  if (val >= 1000) return `$${(val / 1000).toFixed(0)}K`;
  return `$${val.toLocaleString()}`;
};

export default function RoutePlannerDrawer({ isOpen, queue, onRemove, onClear, onSelectDoctor, onClose }) {
  if (!isOpen) return null;
  if (!queue) return null;

  const totalSpend = queue.reduce((acc, d) => acc + d.total_drug_cost, 0);
  const estTravelHours = (queue.length * 0.75).toFixed(1);
  const estMiles = queue.length * 18;

  const handlePrintRoute = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-[#1A2E05]/40 backdrop-blur-sm flex justify-end font-sans">
      <div className="w-full max-w-xl bg-[#E8F5BD] border-l border-[#CBDD8B] shadow-2xl h-full flex flex-col justify-between overflow-y-auto animate-slide-in-right">
        
        {/* Drawer Header */}
        <div className="p-6 border-b border-[#CBDD8B] bg-[#F4FCD9] sticky top-0 z-10 backdrop-blur-md flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#1A2E05] text-white flex items-center justify-center">
              <Navigation className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-black text-[#1A2E05]">Tomorrow's Field Route Planner</h3>
              <p className="text-xs text-[#2A4A0A] font-bold">Targeted Territory Visit Queue ({queue.length} Physicians)</p>
            </div>
          </div>

          <button onClick={onClose} className="p-2 rounded-xl bg-[#CBDD8B] hover:bg-[#B4CB6E] text-[#1A2E05] transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="p-6 space-y-5 flex-1 bg-[#E8F5BD]">
          
          {/* Summary Route KPI Bar */}
          <div className="grid grid-cols-3 gap-3 p-4 rounded-2xl bg-[#F4FCD9] border border-[#CBDD8B] shadow-sm">
            <div className="space-y-0.5">
              <span className="text-[10px] font-bold text-[#2A4A0A] uppercase tracking-wider">Targeted Route Spend</span>
              <p className="text-lg font-black text-[#1A2E05] font-mono">{formatCurrency(totalSpend)}</p>
            </div>
            <div className="space-y-0.5 border-l border-[#CBDD8B] pl-3">
              <span className="text-[10px] font-bold text-[#2A4A0A] uppercase tracking-wider">Est. Travel Time</span>
              <p className="text-lg font-black text-[#1A2E05] font-mono flex items-center gap-1">
                <Clock className="w-4 h-4 text-[#1A2E05]" /> {estTravelHours} hrs
              </p>
            </div>
            <div className="space-y-0.5 border-l border-[#CBDD8B] pl-3">
              <span className="text-[10px] font-bold text-[#2A4A0A] uppercase tracking-wider">Est. Distance</span>
              <p className="text-lg font-black text-[#1A2E05] font-mono">{estMiles} miles</p>
            </div>
          </div>

          {/* Action Bar */}
          <div className="flex items-center justify-between pt-1">
            <span className="text-xs font-black uppercase tracking-wider text-[#1A2E05]">
              Visit Sequence ({queue.length} Stops)
            </span>
            {queue.length > 0 && (
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrintRoute}
                  className="px-3 py-1.5 rounded-lg bg-[#CBDD8B] hover:bg-[#B4CB6E] text-[#1A2E05] text-xs font-bold flex items-center gap-1.5 border border-[#B4CB6E] shadow-sm transition"
                >
                  <Printer className="w-3.5 h-3.5 text-[#1A2E05]" /> Print Itinerary
                </button>
                <button
                  onClick={onClear}
                  className="text-xs text-rose-800 hover:text-rose-900 font-black px-2.5 py-1.5 rounded-lg bg-rose-100 border border-rose-300"
                >
                  Clear Queue
                </button>
              </div>
            )}
          </div>

          {/* Queued Doctor Stops */}
          {queue.length === 0 ? (
            <div className="p-12 text-center rounded-2xl bg-[#F4FCD9] border border-[#CBDD8B] text-[#2A4A0A] space-y-3 shadow-sm">
              <Navigation className="w-8 h-8 text-[#2A4A0A] mx-auto" />
              <p className="text-xs font-bold text-[#1A2E05]">Your field visit queue is currently empty.</p>
              <p className="text-[11px] text-[#2A4A0A]">
                Click "+ Route" on any doctor in the Lead Hub Directory to build your itinerary.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {queue.map((doc, idx) => (
                <div
                  key={doc.npi}
                  className="p-4 rounded-xl bg-[#F4FCD9] border border-[#CBDD8B] hover:border-[#1A2E05] transition flex items-center justify-between gap-3 shadow-sm group"
                >
                  <div className="flex items-center gap-3">
                    <span className="w-7 h-7 rounded-full bg-[#1A2E05] text-white font-bold text-xs flex items-center justify-center shrink-0 font-mono">
                      0{idx + 1}
                    </span>
                    <div>
                      <h4 className="text-sm font-black text-[#1A2E05] group-hover:text-[#0F1C02] transition">
                        {doc.doctor_name}
                      </h4>
                      <p className="text-xs text-[#2A4A0A] font-bold">
                        {doc.specialty} • {doc.city}, {doc.state}
                      </p>
                      <div className="flex items-center gap-3 text-[11px] text-[#2A4A0A] mt-1 font-mono">
                        <span className="text-[#1A2E05] font-black">Spend: {formatCurrency(doc.total_drug_cost)}</span>
                        <span>•</span>
                        <span className="text-[#1A2E05] font-bold">Score: {doc.lead_score}/100</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onSelectDoctor(doc)}
                      className="px-3 py-1.5 rounded-lg bg-[#CBDD8B] hover:bg-[#B4CB6E] text-[#1A2E05] border border-[#B4CB6E] text-xs font-black transition flex items-center gap-1"
                    >
                      <BrainCircuit className="w-3.5 h-3.5" /> Battlecard
                    </button>
                    <button
                      onClick={() => onRemove(doc.npi)}
                      className="p-1.5 rounded-lg bg-[#CBDD8B] hover:bg-rose-200 text-[#1A2E05] hover:text-rose-800 transition"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="p-4 border-t border-[#CBDD8B] bg-[#F4FCD9] flex items-center justify-between text-xs text-[#2A4A0A] sticky bottom-0 z-10 shadow-sm">
          <span className="text-[11px] text-[#2A4A0A] font-bold">Field Route Planning Suite</span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-[#CBDD8B] hover:bg-[#B4CB6E] text-[#1A2E05] font-black transition"
          >
            Close Planner
          </button>
        </div>
      </div>
    </div>
  );
}
