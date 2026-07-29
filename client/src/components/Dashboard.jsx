/**
 * Dashboard.jsx - PharmaTarget Command Center: Intelligent Sales Optimizer
 * 
 * #E8F5BD Cream Pastel Executive Layout with Vibrant Sapphire Blue & Coral Rose Recharts Suite
 */

import React, { useState, useEffect, useMemo } from 'react';
import {
  BarChart,
  Bar,
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ZAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
  Legend,
} from 'recharts';
import {
  Stethoscope,
  DollarSign,
  FileText,
  TrendingUp,
  BrainCircuit,
  Database,
  Filter,
  RefreshCw,
  Search,
  UserCheck,
  Building2,
  Sparkles,
  Copy,
  Check,
  BarChart3,
  ScatterChart as ScatterIcon,
  MapPin,
  Target,
  ShieldCheck,
  SlidersHorizontal,
  ChevronDown,
  Layers,
  Award,
  Zap,
  Calculator,
  Navigation,
  Plus,
  CheckCircle2,
} from 'lucide-react';

import Sidebar from './Sidebar';
import BattlecardDrawer from './BattlecardDrawer';
import LeadScoreBadge from './LeadScoreBadge';
import RoutePlannerDrawer from './RoutePlannerDrawer';
import RoiSimulatorModal from './RoiSimulatorModal';

const formatCurrency = (val) => {
  if (val === undefined || val === null) return '$0';
  if (val >= 1000000) return `$${(val / 1000000).toFixed(2)}M`;
  if (val >= 1000) return `$${(val / 1000).toFixed(0)}K`;
  return `$${val.toLocaleString()}`;
};

const formatNumber = (val) => (!val ? '0' : val.toLocaleString());

export default function Dashboard() {
  const [analyticsData, setAnalyticsData] = useState(null);
  const [doctors, setDoctors] = useState([]);
  const [totalCount, setTotalCount] = useState(0);
  const [summary, setSummary] = useState({
    total_prescriptions: 0,
    total_drug_cost: 0,
    total_doctors: 0,
    tier1_count: 0,
    tier2_count: 0,
    tier3_count: 0,
    avg_lead_score: 0,
    avg_cost_per_doctor: 0,
  });

  const [selectedState, setSelectedState] = useState('All');
  const [selectedSpecialty, setSelectedSpecialty] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTierFilter, setSelectedTierFilter] = useState('All');
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  const [routeQueue, setRouteQueue] = useState([]);
  const [isRouteDrawerOpen, setIsRouteDrawerOpen] = useState(false);
  const [isRoiModalOpen, setIsRoiModalOpen] = useState(false);

  const [sortField, setSortField] = useState('lead_score');
  const [sortOrder, setSortOrder] = useState('desc');

  const [loading, setLoading] = useState(true);
  const [seeding, setSeeding] = useState(false);
  const [seedMessage, setSeedMessage] = useState(null);

  const fetchAnalytics = async () => {
    setLoading(true);
    try {
      const q = new URLSearchParams();
      if (selectedState !== 'All') q.append('state', selectedState);
      if (selectedSpecialty !== 'All') q.append('specialty', selectedSpecialty);

      const res = await fetch(`/api/analytics?${q.toString()}`);
      const data = await res.json();
      if (data.success) {
        setAnalyticsData(data);
        setSummary(data.summary);
        setDoctors(data.doctors);
        setTotalCount(data.doctors.length);
      }
    } catch (err) {
      console.error('Error fetching analytics:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, [selectedState, selectedSpecialty]);

  const handleSeedDatabase = async () => {
    setSeeding(true);
    setSeedMessage(null);
    try {
      const res = await fetch('/api/seed', { method: 'POST' });
      const data = await res.json();
      if (data.success) {
        setSeedMessage(data.message || `✅ Database seeded with 150 records!`);
        setTimeout(() => setSeedMessage(null), 4000);
        setSelectedState('All');
        setSelectedSpecialty('All');
        await fetchAnalytics();
      }
    } catch (err) {
      setSeedMessage('❌ Seeding failed.');
    } finally {
      setSeeding(false);
    }
  };

  const toggleRouteQueue = (doc, e) => {
    if (e) e.stopPropagation();
    setRouteQueue((prev) => {
      const exists = prev.some((item) => item.npi === doc.npi);
      if (exists) {
        return prev.filter((item) => item.npi !== doc.npi);
      } else {
        return [...prev, doc];
      }
    });
  };

  const removeRouteQueueItem = (npi) => {
    setRouteQueue((prev) => prev.filter((item) => item.npi !== npi));
  };

  const clearRouteQueue = () => {
    setRouteQueue([]);
  };

  const processedDoctors = useMemo(() => {
    let list = [...doctors];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (d) =>
          d.doctor_name.toLowerCase().includes(q) ||
          d.npi.includes(q) ||
          d.city.toLowerCase().includes(q) ||
          d.specialty.toLowerCase().includes(q)
      );
    }

    if (selectedTierFilter !== 'All') {
      list = list.filter((d) => d.lead_tier === selectedTierFilter);
    }

    list.sort((a, b) => {
      let valA = a[sortField];
      let valB = b[sortField];
      if (valA === undefined) valA = 0;
      if (valB === undefined) valB = 0;
      if (typeof valA === 'string') {
        return sortOrder === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
      }
      return sortOrder === 'asc' ? valA - valB : valB - valA;
    });

    return list;
  }, [doctors, searchQuery, selectedTierFilter, sortField, sortOrder]);

  const scatterPlotData = useMemo(() => {
    return doctors.map((d) => {
      const isHighValue = d.lead_tier === 'Tier 1' || d.total_drug_cost >= 600000;
      return {
        x: d.total_prescriptions,
        y: d.total_drug_cost,
        name: d.doctor_name,
        specialty: d.specialty,
        city: d.city,
        state: d.state,
        npi: d.npi,
        lead_score: d.lead_score,
        lead_tier: d.lead_tier,
        color: isHighValue ? '#2563EB' : '#F43F5E',
      };
    });
  }, [doctors]);

  return (
    <div className="min-h-screen bg-[#E8F5BD] text-[#1A2E05] flex flex-col lg:flex-row font-sans">
      {/* SIDEBAR NAVIGATION MENU */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        totalCount={summary.total_doctors}
        tier1Count={summary.tier1_count}
        onSeedClick={handleSeedDatabase}
        seeding={seeding}
      />

      {/* MAIN COMMAND CENTER */}
      <div className="flex-1 flex flex-col min-w-0 overflow-x-hidden">
        
        {/* TOP COMMAND HEADER */}
        <header className="sticky top-0 z-30 bg-[#F4FCD9] border-b border-[#CBDD8B] px-6 py-4 flex flex-wrap items-center justify-between gap-4 shadow-sm">
          <div>
            <div className="flex items-center gap-2.5">
              <h2 className="text-xl font-black text-[#1A2E05] tracking-tight">
                PharmaTarget Command Center
              </h2>
              <span className="px-3 py-0.5 text-[10px] font-black uppercase rounded-full bg-[#1A2E05] text-white border border-[#0F1C02]">
                Intelligent Sales Optimizer
              </span>
            </div>
            <p className="text-xs text-[#2A4A0A] mt-0.5 font-bold">
              CMS Medicare Prescriber Intelligence & AI Battlecard Engine
            </p>
          </div>

          {/* Quick Action Controls & Filters */}
          <div className="flex items-center gap-3 flex-wrap">
            <button
              onClick={() => setIsRouteDrawerOpen(true)}
              className="px-4 py-2 rounded-xl bg-[#1A2E05] hover:bg-[#0F1C02] text-white border border-[#0F1C02] text-xs font-black transition flex items-center gap-2 shadow-sm"
            >
              <Navigation className="w-3.5 h-3.5 text-white" />
              <span>Route Queue ({routeQueue.length})</span>
            </button>

            <button
              onClick={() => setIsRoiModalOpen(true)}
              className="px-4 py-2 rounded-xl bg-[#CBDD8B] hover:bg-[#B4CB6E] text-[#1A2E05] border border-[#B4CB6E] text-xs font-black transition flex items-center gap-2 shadow-sm"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#1A2E05]" />
              <span>ROI Simulator</span>
            </button>

            <div className="flex items-center gap-1.5 bg-[#CBDD8B]/70 border border-[#B4CB6E] rounded-xl px-3 py-1.5 text-xs shadow-sm">
              <MapPin className="w-3.5 h-3.5 text-[#1A2E05]" />
              <select
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                className="bg-transparent text-[#1A2E05] font-black focus:outline-none cursor-pointer"
              >
                <option value="All">All States (CA, NY, TX, FL, IL)</option>
                {analyticsData?.filters?.states.map((st) => (
                  <option key={st} value={st}>{`State: ${st}`}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-1.5 bg-[#CBDD8B]/70 border border-[#B4CB6E] rounded-xl px-3 py-1.5 text-xs shadow-sm">
              <Stethoscope className="w-3.5 h-3.5 text-[#1A2E05]" />
              <select
                value={selectedSpecialty}
                onChange={(e) => setSelectedSpecialty(e.target.value)}
                className="bg-transparent text-[#1A2E05] font-black focus:outline-none cursor-pointer"
              >
                <option value="All">All Specialties</option>
                {analyticsData?.filters?.specialties.map((sp) => (
                  <option key={sp} value={sp}>{sp}</option>
                ))}
              </select>
            </div>
          </div>
        </header>

        {/* MAIN BODY AREA */}
        <main className="flex-1 p-6 space-y-6 max-w-[1700px] w-full mx-auto">
          
          {/* LEAD SCORING METHODOLOGY FORMULA BANNER */}
          <div className="p-4 rounded-2xl bg-[#F4FCD9] border border-[#CBDD8B] flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#1A2E05] text-white flex items-center justify-center shrink-0">
                <Calculator className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-xs font-black uppercase text-[#1A2E05] tracking-wider">
                    Target Lead Prioritization Algorithm Formula
                  </h4>
                  <span className="text-[10px] font-mono font-black text-[#1A2E05] px-2 py-0.5 rounded bg-[#CBDD8B] border border-[#B4CB6E]">
                    Weighted 0–100 Score
                  </span>
                </div>
                <p className="text-xs text-[#1A2E05] mt-1 font-mono">
                  Score = <span className="text-[#2563EB] font-black">(Normalized Rx Volume × 40%)</span> + <span className="text-[#059669] font-black">(Normalized Drug Spend × 60%)</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-[11px] font-black flex-wrap">
              <span className="px-2.5 py-1 rounded-lg badge-tier1-teal font-mono">
                Tier 1 (&gt;80): High Priority
              </span>
              <span className="px-2.5 py-1 rounded-lg badge-tier2-amber font-mono">
                Tier 2 (50–80): Growth Target
              </span>
              <span className="px-2.5 py-1 rounded-lg badge-tier3-gray font-mono">
                Tier 3 (&lt;50): Maintenance
              </span>
            </div>
          </div>
          
          {/* ASYMMETRIC SUMMARY STATS KPI SECTION */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-7 stealth-card p-6 relative overflow-hidden flex flex-col justify-between">
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#2A4A0A] flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-[#2563EB]" /> Market Spend & Target Intelligence
                  </span>
                  <h3 className="text-4xl font-black text-[#1A2E05] mt-1 font-mono tracking-tight">
                    {formatCurrency(summary.total_drug_cost)}
                  </h3>
                  <p className="text-xs text-[#2A4A0A] mt-1 font-bold">
                    Aggregate CMS Medicare Part D expenditure across active territory
                  </p>
                </div>

                <div className="p-3 rounded-2xl bg-[#1A2E05] text-white flex items-center gap-2 shadow-sm">
                  <Target className="w-6 h-6 text-white" />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-6 mt-4 border-t border-[#CBDD8B]">
                <div className="space-y-0.5">
                  <span className="text-[10px] font-bold text-[#2A4A0A] uppercase">Tier 1 High Priority</span>
                  <p className="text-xl font-black text-[#059669] font-mono">{summary.tier1_count} <span className="text-xs font-normal text-[#2A4A0A]">Leads</span></p>
                </div>
                <div className="space-y-0.5 border-l border-[#CBDD8B] pl-3">
                  <span className="text-[10px] font-bold text-[#2A4A0A] uppercase">Tier 2 Growth Targets</span>
                  <p className="text-xl font-black text-[#D97706] font-mono">{summary.tier2_count} <span className="text-xs font-normal text-[#2A4A0A]">Leads</span></p>
                </div>
                <div className="space-y-0.5 border-l border-[#CBDD8B] pl-3">
                  <span className="text-[10px] font-bold text-[#2A4A0A] uppercase">Avg Territory Score</span>
                  <p className="text-xl font-black text-[#2563EB] font-mono">{summary.avg_lead_score}<span className="text-xs font-normal text-[#2A4A0A]">/100</span></p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 stealth-card p-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#2A4A0A]">Total Rx Claims Volume</span>
                  <FileText className="w-5 h-5 text-[#2563EB]" />
                </div>
                <div>
                  <h4 className="text-3xl font-black text-[#1A2E05] font-mono">{formatNumber(summary.total_prescriptions)}</h4>
                  <p className="text-xs text-[#2A4A0A] mt-0.5 font-bold">Total annual prescription claim count</p>
                </div>
              </div>

              <div className="pt-4 border-t border-[#CBDD8B] flex items-center justify-between text-xs">
                <span className="text-[#1A2E05] font-bold">Avg Spend / Doctor:</span>
                <span className="font-mono font-black text-[#059669] text-sm">{formatCurrency(summary.avg_cost_per_doctor)}</span>
              </div>
            </div>
          </div>

          {/* RECHARTS ANALYTICS VISUALIZATION SUITE */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="stealth-card p-6 flex flex-col justify-between">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-base font-black text-[#1A2E05] flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-[#2563EB]" />
                    Market Share by Specialty: Cost vs. Volume
                  </h3>
                  <p className="text-xs text-[#2A4A0A] mt-0.5 font-bold">
                    Aggregated drug expenditure ($ Millions) and claim volume (Thousands)
                  </p>
                </div>
                <span className="badge-tier1-teal px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold">
                  Stacked Specialty Data
                </span>
              </div>

              <div className="h-80 w-full mt-2">
                {analyticsData?.market_share_by_specialty?.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={analyticsData.market_share_by_specialty}
                      margin={{ top: 15, right: 30, left: 10, bottom: 25 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#CBDD8B" />
                      <XAxis dataKey="specialty" stroke="#1A2E05" fontSize={11} angle={-15} textAnchor="end" />
                      <YAxis yAxisId="left" orientation="left" stroke="#2563EB" fontSize={11} tickFormatter={(v) => `$${v}M`} />
                      <YAxis yAxisId="right" orientation="right" stroke="#F43F5E" fontSize={11} tickFormatter={(v) => `${v}k`} />
                      <Tooltip formatter={(value, name) => [name === 'spend_millions' ? `$${value}M Spend` : `${value}k Rx Claims`, name === 'spend_millions' ? 'Drug Spend' : 'Rx Claims']} />
                      <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                      <Bar yAxisId="left" dataKey="spend_millions" name="Spend ($ Millions)" fill="#2563EB" radius={[6, 6, 0, 0]} />
                      <Bar yAxisId="right" dataKey="volume_thousands" name="Rx Volume (Thousands)" fill="#F43F5E" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full flex items-center justify-center text-xs text-[#2A4A0A]">
                    Loading specialty market share data...
                  </div>
                )}
              </div>
            </div>

            <div className="stealth-card p-6 flex flex-col justify-between">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-base font-black text-[#1A2E05] flex items-center gap-2">
                    <ScatterIcon className="w-5 h-5 text-[#2563EB]" />
                    The Opportunity Matrix: Drug Spend vs. Prescriptions
                  </h3>
                  <p className="text-xs text-[#2A4A0A] mt-0.5 font-bold">
                    Bubbles color-coded: <strong className="text-[#2563EB] font-black">Sapphire Blue (High Value Target)</strong> vs <strong className="text-[#F43F5E] font-black">Coral Rose (Standard Volume)</strong>
                  </p>
                </div>
                <span className="badge-tier1-teal px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold">
                  Lead Prioritization Matrix
                </span>
              </div>

              <div className="h-80 w-full mt-2">
                {scatterPlotData.length > 0 ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <ScatterChart margin={{ top: 15, right: 30, bottom: 25, left: 10 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#CBDD8B" />
                      <XAxis type="number" dataKey="x" name="Rx Volume" stroke="#1A2E05" fontSize={11} tickFormatter={(v) => `${(v / 1000).toFixed(1)}k Rx`} />
                      <YAxis type="number" dataKey="y" name="Total Spend" stroke="#1A2E05" fontSize={11} tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`} />
                      <ZAxis type="number" dataKey="lead_score" range={[80, 260]} />
                      <Tooltip
                        cursor={{ strokeDasharray: '3 3' }}
                        content={({ active, payload }) => {
                          if (active && payload && payload.length) {
                            const d = payload[0].payload;
                            return (
                              <div className="bg-[#F4FCD9] border border-[#CBDD8B] p-3.5 rounded-xl shadow-xl text-xs space-y-1">
                                <div className="flex items-center justify-between gap-2 pb-1 border-b border-[#CBDD8B]">
                                  <span className="font-black text-[#1A2E05]">{d.name}</span>
                                  <LeadScoreBadge score={d.lead_score} tier={d.lead_tier} />
                                </div>
                                <p className="text-[#2A4A0A] font-bold">{d.specialty} ({d.city}, {d.state})</p>
                                <p className="text-[#059669] font-black">Total Spend: {formatCurrency(d.y)}</p>
                                <p className="text-[#2563EB] font-bold">Rx Volume: {formatNumber(d.x)} claims</p>
                              </div>
                            );
                          }
                          return null;
                        }}
                      />
                      <Scatter name="Physicians" data={scatterPlotData}>
                        {scatterPlotData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} fillOpacity={0.85} />
                        ))}
                      </Scatter>
                    </ScatterChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full flex items-center justify-center text-xs text-[#2A4A0A]">
                    No doctor data available for current selection.
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* THE DOCTOR DIRECTORY: INTERACTIVE LEAD HUB */}
          <div className="stealth-card p-6 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-black text-[#1A2E05] flex items-center gap-2">
                  <UserCheck className="w-5 h-5 text-[#2563EB]" />
                  Interactive Lead Hub Directory
                </h3>
                <p className="text-xs text-[#2A4A0A] mt-0.5 font-bold">
                  Click any physician row to open the Field Consultant Slide-Out Drawer and generate a custom AI Sales Battlecard
                </p>
              </div>

              {/* Table Controls */}
              <div className="flex items-center gap-3 flex-wrap">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-[#2A4A0A] absolute left-3 top-2.5" />
                  <input
                    type="text"
                    placeholder="Filter by NPI or Name..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-8 pr-3 py-1.5 bg-[#CBDD8B]/70 border border-[#B4CB6E] rounded-xl text-xs text-[#1A2E05] placeholder-[#2A4A0A] focus:outline-none focus:border-[#2563EB] font-black"
                  />
                </div>

                <select
                  value={selectedTierFilter}
                  onChange={(e) => setSelectedTierFilter(e.target.value)}
                  className="bg-[#CBDD8B]/70 border border-[#B4CB6E] rounded-xl px-3 py-1.5 text-xs text-[#1A2E05] font-black focus:outline-none"
                >
                  <option value="All">All Lead Tiers</option>
                  <option value="Tier 1">Tier 1 (High Priority &gt; 80)</option>
                  <option value="Tier 2">Tier 2 (Growth Target 50-80)</option>
                  <option value="Tier 3">Tier 3 (Maintenance &lt; 50)</option>
                </select>
              </div>
            </div>

            {/* Sortable Lead Hub Directory Table */}
            <div className="overflow-x-auto rounded-xl border border-[#CBDD8B]">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="bg-[#CBDD8B] text-[#1A2E05] uppercase tracking-wider font-black border-b border-[#B4CB6E]">
                    <th className="py-3.5 px-4 cursor-pointer" onClick={() => { setSortField('lead_score'); setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc'); }}>
                      Lead Priority Tier {sortField === 'lead_score' && (sortOrder === 'asc' ? '▲' : '▼')}
                    </th>
                    <th className="py-3.5 px-4 cursor-pointer" onClick={() => { setSortField('doctor_name'); setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc'); }}>
                      Physician Name
                    </th>
                    <th className="py-3.5 px-4">NPI</th>
                    <th className="py-3.5 px-4">Specialty</th>
                    <th className="py-3.5 px-4">Location</th>
                    <th className="py-3.5 px-4 text-right cursor-pointer" onClick={() => { setSortField('total_prescriptions'); setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc'); }}>
                      Rx Claims {sortField === 'total_prescriptions' && (sortOrder === 'asc' ? '▲' : '▼')}
                    </th>
                    <th className="py-3.5 px-4 text-right cursor-pointer" onClick={() => { setSortField('total_drug_cost'); setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc'); }}>
                      Total Spend {sortField === 'total_drug_cost' && (sortOrder === 'asc' ? '▲' : '▼')}
                    </th>
                    <th className="py-3.5 px-4 text-right">Cost / Rx</th>
                    <th className="py-3.5 px-4 text-center">Route Queue</th>
                    <th className="py-3.5 px-4 text-center">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#CBDD8B] font-sans">
                  {loading ? (
                    <tr>
                      <td colSpan={10} className="py-16 text-center text-[#2A4A0A]">
                        <div className="flex items-center justify-center gap-2">
                          <RefreshCw className="w-5 h-5 animate-spin text-[#2563EB]" />
                          <span className="font-black text-[#1A2E05]">Loading Prescriber Analytics...</span>
                        </div>
                      </td>
                    </tr>
                  ) : processedDoctors.length === 0 ? (
                    <tr>
                      <td colSpan={10} className="py-16 text-center text-[#2A4A0A]">
                        No doctors match the selected lead hub filters.
                      </td>
                    </tr>
                  ) : (
                    processedDoctors.map((doc) => {
                      const isQueued = routeQueue.some((item) => item.npi === doc.npi);

                      return (
                        <tr
                          key={doc.npi || doc._id}
                          onClick={() => setSelectedDoctor(doc)}
                          className="hover:bg-[#CBDD8B]/50 transition duration-150 cursor-pointer group"
                        >
                          <td className="py-3.5 px-4">
                            <LeadScoreBadge score={doc.lead_score} tier={doc.lead_tier} label={doc.tier_label} />
                          </td>

                          <td className="py-3.5 px-4 font-black text-[#1A2E05] group-hover:text-[#2563EB] transition">
                            {doc.doctor_name}
                          </td>

                          <td className="py-3.5 px-4 font-mono font-bold text-[#2A4A0A]">{doc.npi}</td>

                          <td className="py-3.5 px-4">
                            <span className="px-2.5 py-1 rounded-lg bg-[#CBDD8B] text-[#1A2E05] text-[11px] font-black border border-[#B4CB6E]">
                              {doc.specialty}
                            </span>
                          </td>

                          <td className="py-3.5 px-4 text-[#2A4A0A] font-bold">
                            {doc.city}, <strong className="text-[#1A2E05]">{doc.state}</strong>
                          </td>

                          <td className="py-3.5 px-4 text-right font-mono text-[#1A2E05] font-black">
                            {formatNumber(doc.total_prescriptions)}
                          </td>

                          <td className="py-3.5 px-4 text-right font-mono font-black text-[#059669]">
                            {formatCurrency(doc.total_drug_cost)}
                          </td>

                          <td className="py-3.5 px-4 text-right font-mono text-[#2563EB] font-black">
                            ${doc.avg_cost_per_rx || (doc.total_prescriptions ? (doc.total_drug_cost / doc.total_prescriptions).toFixed(2) : '0')}
                          </td>

                          <td className="py-3.5 px-4 text-center">
                            <button
                              onClick={(e) => toggleRouteQueue(doc, e)}
                              className={`px-2.5 py-1 rounded-lg text-[11px] font-black transition flex items-center gap-1 mx-auto ${
                                isQueued
                                  ? 'bg-[#C1E995] text-[#0F1C02] border border-[#99D15D]'
                                  : 'bg-[#CBDD8B] hover:bg-[#B4CB6E] text-[#1A2E05] border border-[#B4CB6E]'
                              }`}
                            >
                              {isQueued ? (
                                <>
                                  <CheckCircle2 className="w-3 h-3 text-[#0F1C02]" /> Queued
                                </>
                              ) : (
                                <>
                                  <Plus className="w-3 h-3 text-[#2563EB]" /> Route
                                </>
                              )}
                            </button>
                          </td>

                          <td className="py-3.5 px-4 text-center">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedDoctor(doc);
                              }}
                              className="px-3 py-1 rounded-lg bg-[#CBDD8B] hover:bg-[#B4CB6E] text-[#1A2E05] border border-[#B4CB6E] text-[11px] font-black transition shadow-sm"
                            >
                              AI Battlecard →
                            </button>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </main>
      </div>

      <BattlecardDrawer doctor={selectedDoctor} onClose={() => setSelectedDoctor(null)} />

      <RoutePlannerDrawer
        queue={routeQueue}
        onRemove={removeRouteQueueItem}
        onClear={clearRouteQueue}
        onSelectDoctor={(doc) => {
          setSelectedDoctor(doc);
          setIsRouteDrawerOpen(false);
        }}
        onClose={() => setIsRouteDrawerOpen(false)}
        isOpen={isRouteDrawerOpen}
      />

      <RoiSimulatorModal isOpen={isRoiModalOpen} onClose={() => setIsRoiModalOpen(false)} />
    </div>
  );
}
