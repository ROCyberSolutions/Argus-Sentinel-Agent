
import React, { useState, useEffect, useMemo } from 'react';
import { BountyProgram } from '../types';
import { 
  ShieldCheck, Target, Globe, Clock, ChevronRight, 
  Loader2, Search, Award, Filter, 
  ArrowUpDown, Zap, RefreshCw, BarChart3, TrendingUp, 
  DollarSign, Briefcase, AlertOctagon, LayoutGrid, Layers, Gem,
  ZapOff, FastForward
} from 'lucide-react';
import { fetchRealBounties } from '../services/geminiService';

interface Props {
  onSelectProgram: (program: BountyProgram) => void;
}

const NexusView: React.FC<Props> = ({ onSelectProgram }) => {
  const [programs, setPrograms] = useState<BountyProgram[]>([]);
  const [loading, setLoading] = useState(true);
  const [categoryFilter, setCategoryFilter] = useState<string>('ALL');
  const [difficultyFilter, setDifficultyFilter] = useState<string>('ALL');
  const [earningsBracket, setEarningsBracket] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<'REWARD_DESC' | 'EFFICIENCY' | 'NAME' | 'TIME'>('EFFICIENCY');
  const [segregationMode, setSegregationMode] = useState<'DIFFICULTY' | 'EARNINGS'>('DIFFICULTY');
  const [lastSync, setLastSync] = useState<string>('--:--:--');

  const init = async () => {
    setLoading(true);
    try {
      const data = await fetchRealBounties();
      setPrograms(data);
      setLastSync(new Date().toLocaleTimeString());
    } catch (err) {
      console.error("Failed to sync programs:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    init();
  }, []);

  const parseTimeToHours = (timeStr: string): number => {
    const cleanStr = timeStr.toLowerCase();
    const val = parseInt(cleanStr) || 24;
    if (cleanStr.includes('hour')) return val;
    if (cleanStr.includes('day')) return val * 24;
    if (cleanStr.includes('week')) return val * 24 * 7;
    if (cleanStr.includes('month')) return val * 24 * 30;
    return val;
  };

  const filteredPrograms = useMemo(() => {
    return programs.filter(p => {
      const matchesCat = categoryFilter === 'ALL' || p.category === categoryFilter;
      const matchesDiff = difficultyFilter === 'ALL' || p.difficulty === difficultyFilter;
      
      let matchesBracket = true;
      if (earningsBracket === 'HIGH') matchesBracket = p.maxBounty >= 50000;
      if (earningsBracket === 'MID') matchesBracket = p.maxBounty >= 10000 && p.maxBounty < 50000;
      if (earningsBracket === 'LOW') matchesBracket = p.maxBounty < 10000;
      
      return matchesCat && matchesDiff && matchesBracket;
    });
  }, [programs, categoryFilter, difficultyFilter, earningsBracket]);

  const sortedPrograms = useMemo(() => {
    const result = [...filteredPrograms];
    result.sort((a, b) => {
      switch (sortBy) {
        case 'REWARD_DESC': return b.maxBounty - a.maxBounty;
        case 'NAME': return a.company.localeCompare(b.company);
        case 'TIME': return parseTimeToHours(a.avgResponseTime) - parseTimeToHours(b.avgResponseTime);
        case 'EFFICIENCY': {
          // Efficiency = Potential / Response Time (Higher is better)
          const effA = a.maxBounty / parseTimeToHours(a.avgResponseTime);
          const effB = b.maxBounty / parseTimeToHours(b.avgResponseTime);
          return effB - effA;
        }
        default: return 0;
      }
    });
    return result;
  }, [filteredPrograms, sortBy]);

  const groups = useMemo(() => {
    if (segregationMode === 'DIFFICULTY') {
      return {
        'ELITE_TIER (INSANE)': sortedPrograms.filter(p => p.difficulty === 'INSANE'),
        'ADVANCED_TIER (HARD)': sortedPrograms.filter(p => p.difficulty === 'HARD'),
        'STANDARD_TIER (MEDIUM)': sortedPrograms.filter(p => p.difficulty === 'MEDIUM'),
        'ENTRY_TIER (EASY)': sortedPrograms.filter(p => p.difficulty === 'EASY'),
      };
    } else {
      return {
        'HIGH_CAPITAL ($50k+)': sortedPrograms.filter(p => p.maxBounty >= 50000),
        'MID_CAPITAL ($10k-$50k)': sortedPrograms.filter(p => p.maxBounty >= 10000 && p.maxBounty < 50000),
        'OPERATIONAL_YIELD (<$10k)': sortedPrograms.filter(p => p.maxBounty < 10000),
      };
    }
  }, [sortedPrograms, segregationMode]);

  const getDifficultyColor = (diff: string) => {
    switch (diff) {
      case 'EASY': return 'text-green-400 border-green-500/30';
      case 'MEDIUM': return 'text-yellow-400 border-yellow-500/30';
      case 'HARD': return 'text-orange-400 border-orange-500/30';
      case 'INSANE': return 'text-red-500 border-red-500/30';
      default: return 'text-white/40';
    }
  };

  return (
    <div className="h-full flex flex-col gap-4 p-4 md:p-6 bg-black/40 overflow-hidden animate-in fade-in duration-500">
      <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center border-b border-[#0aff0a]/20 pb-4 gap-4">
        <div>
          <h2 className="vt323 text-5xl text-[#0aff0a] uppercase tracking-widest leading-none flex items-center gap-3">
            <Gem className="text-[#0aff0a] animate-pulse" /> BOUNTY_NEXUS_MATRIX
          </h2>
          <p className="text-[10px] font-mono opacity-40 uppercase tracking-widest mt-1">
            Global aggregation of active targets filtered by ROI efficiency.
          </p>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex bg-black/60 border border-white/10 rounded p-1 font-mono text-[9px]">
             <button 
              onClick={() => setSegregationMode('DIFFICULTY')} 
              className={`px-3 py-1 transition-all ${segregationMode === 'DIFFICULTY' ? 'bg-[#0aff0a] text-black' : 'opacity-40 hover:opacity-100'}`}
             >
               TIERS
             </button>
             <button 
              onClick={() => setSegregationMode('EARNINGS')} 
              className={`px-3 py-1 transition-all ${segregationMode === 'EARNINGS' ? 'bg-[#0aff0a] text-black' : 'opacity-40 hover:opacity-100'}`}
             >
               BRACKETS
             </button>
          </div>
          <button onClick={init} disabled={loading} className="p-2 border border-[#0aff0a]/30 hover:bg-[#0aff0a]/10 text-[#0aff0a]">
            <RefreshCw size={18} className={loading ? 'animate-spin' : ''} />
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-4 items-center bg-black/60 p-3 border border-white/5 rounded-lg text-[10px] font-mono">
         <div className="flex items-center gap-2">
           <Filter size={12} className="opacity-30"/>
           <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="bg-black border border-white/10 px-2 py-1 text-[#0aff0a] outline-none">
             <option value="ALL">ALL_DOMAINS</option>
             <option value="WEB">WEB_APP</option>
             <option value="API">API_ENDPOINTS</option>
             <option value="MOBILE">MOBILE_SEC</option>
             <option value="INFRA">INFRA</option>
           </select>
         </div>
         <div className="flex items-center gap-2">
           <AlertOctagon size={12} className="opacity-30"/>
           <select value={difficultyFilter} onChange={(e) => setDifficultyFilter(e.target.value)} className="bg-black border border-white/10 px-2 py-1 text-[#0aff0a] outline-none">
             <option value="ALL">ANY_COMPLEXITY</option>
             <option value="EASY">EASY</option>
             <option value="MEDIUM">MEDIUM</option>
             <option value="HARD">HARD</option>
             <option value="INSANE">INSANE</option>
           </select>
         </div>
         <div className="flex items-center gap-2">
           <Clock size={12} className="opacity-30"/>
           <select value={sortBy} onChange={(e) => setSortBy(e.target.value as any)} className="bg-black border border-white/10 px-3 py-1 text-[#0aff0a] outline-none">
              <option value="EFFICIENCY">RANK: ROI_EFFICIENCY</option>
              <option value="REWARD_DESC">RANK: MAX_PAYOUT</option>
              <option value="TIME">RANK: RESPONSE_TIME</option>
              <option value="NAME">RANK: ALPHABETICAL</option>
           </select>
         </div>
      </div>

      <div className="flex-1 overflow-y-auto custom-scroll pr-2">
        {loading ? (
          <div className="h-full flex flex-col items-center justify-center gap-6 opacity-40">
             <div className="w-16 h-16 border-4 border-[#0aff0a] border-t-transparent rounded-full animate-spin" />
             <p className="vt323 text-3xl uppercase tracking-widest">Parsing_Bounty_Metadata...</p>
          </div>
        ) : (
          <div className="space-y-12 pb-10">
            {/* Explicitly cast Object.entries(groups) to [string, BountyProgram[]][] to fix unknown type errors on groupPrograms */}
            {(Object.entries(groups) as [string, BountyProgram[]][]).map(([title, groupPrograms]) => (
              groupPrograms.length > 0 && (
                <div key={title} className="space-y-4">
                  <h3 className="vt323 text-3xl text-white/80 flex items-center gap-2 border-b border-white/5 pb-2">
                    <Layers size={18} className="text-[#0aff0a]" /> {title}
                    <span className="text-[10px] font-mono opacity-20 ml-auto">{groupPrograms.length} TARGETS</span>
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {groupPrograms.map(p => (
                      <div 
                        key={p.id} 
                        onClick={() => onSelectProgram(p)} 
                        className="border border-white/10 bg-black/80 p-5 rounded-lg hover:border-[#0aff0a]/50 transition-all cursor-pointer group flex flex-col h-full hover:shadow-[0_0_20px_rgba(10,255,10,0.05)] relative overflow-hidden"
                      >
                        {/* Efficiency Badge */}
                        <div className="absolute -top-1 -right-1 p-2 bg-black border-l border-b border-white/10 z-10">
                           <div className="flex flex-col items-end">
                              <span className="text-[7px] opacity-30 uppercase">Efficiency_Index</span>
                              <span className="text-[10px] font-bold text-[#0aff0a]">{(p.maxBounty / parseTimeToHours(p.avgResponseTime) / 10).toFixed(1)}</span>
                           </div>
                        </div>

                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <span className={`text-[8px] font-mono px-2 py-0.5 rounded border uppercase font-bold mb-2 inline-block ${getDifficultyColor(p.difficulty)}`}>
                              {p.difficulty}
                            </span>
                            <h3 className="vt323 text-3xl text-white group-hover:text-[#0aff0a] truncate leading-none mt-1">{p.company}</h3>
                          </div>
                          <div className="text-right mt-6">
                            <p className="vt323 text-3xl text-[#00f7ff] leading-none">${(p.maxBounty / 1000).toFixed(0)}K</p>
                            <p className="text-[8px] opacity-30 font-mono mt-1">CAPITAL_CEILING</p>
                          </div>
                        </div>

                        <div className="flex-1 p-3 bg-white/5 border-l border-white/10 text-[10px] opacity-60 leading-relaxed italic mb-4">
                          "{p.policySummary}"
                        </div>

                        <div className="flex justify-between items-center text-[9px] font-mono opacity-40 mt-auto pt-3 border-t border-white/5">
                           <div className="flex items-center gap-3">
                              <span className="flex items-center gap-1.5"><Clock size={12} className="text-[#00f7ff]"/> {p.avgResponseTime}</span>
                              <span className="flex items-center gap-1.5"><Target size={12}/> {p.activeScope.length} SITES</span>
                           </div>
                           <button className="flex items-center gap-1 text-[#0aff0a] hover:text-white transition-colors">
                              ENGAGE <ChevronRight size={10} />
                           </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )
            ))}
            {sortedPrograms.length === 0 && (
              <div className="col-span-full py-20 text-center opacity-20 vt323 text-3xl uppercase">No operative data matches current matrix parameters</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default NexusView;
