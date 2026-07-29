/**
 * LeadScoreBadge.jsx - High-Contrast Status Badge Column for Lead Tiers
 */

import React from 'react';

export default function LeadScoreBadge({ score, tier, label }) {
  const numScore = score || 50;

  if (numScore > 80 || tier === 'Tier 1') {
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300 text-xs font-black shadow-sm">
        <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
        Tier 1 ({numScore})
      </span>
    );
  }

  if (numScore >= 50 || tier === 'Tier 2') {
    return (
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300 text-xs font-black shadow-sm">
        <span className="w-2 h-2 rounded-full bg-amber-600" />
        Tier 2 ({numScore})
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-200 text-slate-900 border border-slate-300 text-xs font-black shadow-sm">
      <span className="w-2 h-2 rounded-full bg-slate-600" />
      Tier 3 ({numScore})
    </span>
  );
}
