/**
 * Sidebar.jsx - #E8F5BD Cream Pastel Executive Navigation Menu
 */

import React from 'react';
import {
  LayoutDashboard,
  Users,
  BarChart3,
  BrainCircuit,
  Database,
} from 'lucide-react';

export default function Sidebar({ activeTab, setActiveTab, totalCount, tier1Count, onSeedClick, seeding }) {
  const navItems = [
    { id: 'overview', label: 'Command Center', icon: LayoutDashboard },
    { id: 'directory', label: 'Lead Hub Directory', icon: Users, badge: totalCount },
    { id: 'analytics', label: 'Market Analytics', icon: BarChart3 },
    { id: 'battlecards', label: 'AI Field Consultant', icon: BrainCircuit, badge: tier1Count ? `${tier1Count} Hot` : null },
  ];

  return (
    <aside className="w-full lg:w-64 bg-[#F4FCD9] border-r border-[#CBDD8B] p-5 flex flex-col justify-between shrink-0 font-sans shadow-sm">
      <div className="space-y-6">
        {/* Brand Header */}
        <div className="flex items-center gap-3 px-2 py-1">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#1A2E05] via-[#2A4A0A] to-[#3B660E] flex items-center justify-center shadow-md shadow-lime-950/20">
            <BrainCircuit className="w-5 h-5 text-white font-bold" />
          </div>
          <div>
            <h1 className="text-base font-black text-[#1A2E05] tracking-tight">PharmaTarget</h1>
            <p className="text-[10px] font-extrabold tracking-wider text-[#2A4A0A] uppercase">Command Center</p>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-xs font-black transition duration-150 ${
                  isActive
                    ? 'bg-[#1A2E05] text-white shadow-md shadow-lime-950/20 border border-[#0F1C02]'
                    : 'text-[#1A2E05] hover:text-[#0F1C02] hover:bg-[#CBDD8B]/60'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-[#2A4A0A]'}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span
                    className={`px-2 py-0.5 text-[10px] font-black rounded-md ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-[#CBDD8B] text-[#1A2E05]'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Sidebar Controls */}
      <div className="space-y-3 pt-4 border-t border-[#CBDD8B]">
        <button
          onClick={onSeedClick}
          disabled={seeding}
          className="w-full flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#CBDD8B] hover:bg-[#B4CB6E] text-[#1A2E05] border border-[#B4CB6E] text-xs font-black transition disabled:opacity-50 shadow-sm"
        >
          <Database className={`w-4 h-4 text-[#1A2E05] ${seeding ? 'animate-spin' : ''}`} />
          <span>{seeding ? 'Seeding Data...' : 'Seed 150 Prescribers'}</span>
        </button>

        <div className="px-3 py-2 rounded-xl bg-[#CBDD8B]/70 border border-[#B4CB6E] text-[11px] text-[#1A2E05] flex items-center justify-between shadow-sm">
          <span className="flex items-center gap-1.5 text-[#1A2E05] font-black">
            <span className="w-2 h-2 rounded-full bg-[#2A4A0A] animate-pulse" />
            Groq Llama 3 70B
          </span>
          <span className="text-[#2A4A0A] font-mono font-black">v2.4</span>
        </div>
      </div>
    </aside>
  );
}
