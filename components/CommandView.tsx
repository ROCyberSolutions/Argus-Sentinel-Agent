
import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from 'recharts';
import { ComplianceScore } from '../types';
import { ShieldCheck, FileText, TrendingUp, X, Loader2, Download, AlertCircle, Globe, Zap, BarChart3 } from 'lucide-react';
// Fix: Renamed import to match existing service export
import { fetchGlobalThreats } from '../services/geminiService';

interface Props {
  compliance: ComplianceScore[];
  stealth?: boolean;
}

const CommandView: React.FC<Props> = ({ compliance, stealth }) => {
  const [threatFeed, setThreatFeed] = useState<string>("Initializing threat feed link...");
  const [loadingThreats, setLoadingThreats] = useState(true);

  const T = (h: string, c: string) => stealth ? c : h;

  useEffect(() => {
    const getThreats = async () => {
      setLoadingThreats(true);
      // Fix: Used correct service function name
      const data = await fetchGlobalThreats();
      setThreatFeed(data || "No recent high-impact events detected.");
      setLoadingThreats(false);
    };
    getThreats();
  }, []);

  return (
    <div className={`h-full flex flex-col gap-4 md:gap-6 overflow-y-auto pr-2 custom-scroll p-2 md:p-6 ${stealth ? 'bg-white' : 'bg-black/40'}`}>
      
      {/* Real World Threat Ticker */}
      <div className={`flex-none border p-4 rounded-xl relative overflow-hidden group ${stealth ? 'border-gray-200 bg-gray-50' : 'border-[#ff00ff]/30 bg-black/80'}`}>
         <div className="absolute top-0 right-0 p-2 opacity-5"><Globe size={64} className={stealth ? '' : 'animate-spin-slow'} /></div>
         <h3 className={`text-xl flex items-center gap-2 uppercase mb-3 border-b pb-2 ${stealth ? 'text-blue-600 border-blue-100 font-bold' : 'vt323 text-2xl text-[#ff00ff] border-[#ff00ff]/20'}`}>
           < Zap size={18} className={stealth ? '' : 'animate-pulse'} /> {T('Live_Global_Threat_Intelligence', 'Market_Activity_Feed')}
         </h3>
         <div className={`text-[10px] md:text-xs font-mono leading-relaxed min-h-[60px] ${stealth ? 'text-gray-600' : 'opacity-80'}`}>
            {loadingThreats ? (
              <div className="flex items-center gap-3 animate-pulse uppercase tracking-widest">
                <Loader2 className="animate-spin" size={14} /> {T('SCRAPING_DARK_WEB_FEEDS...', 'UPDATING_ANALYTICS...')}
              </div>
            ) : (
              <div className="animate-in fade-in slide-in-from-bottom duration-1000">
                 {threatFeed}
              </div>
            )}
         </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6 min-h-[300px]">
        <div className={`lg:col-span-7 border p-5 rounded-xl flex flex-col relative overflow-hidden ${stealth ? 'border-gray-200 bg-white' : 'border-[#00f7ff]/40 bg-black/60 shadow-[inset_0_0_30px_rgba(0,247,255,0.05)]'}`}>
          <h2 className={`text-[10px] md:text-xs font-bold mb-4 flex items-center gap-2 border-b pb-2 uppercase tracking-widest leading-none ${stealth ? 'text-blue-600 border-blue-50' : 'text-[#00f7ff] border-[#00f7ff]/40'}`}>
            <ShieldCheck className="w-4 h-4" /> {T('Compliance_Readiness_Mapping', 'Readiness_KPI_Metrics')}
          </h2>
          <div className="flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={compliance} layout="vertical" margin={{ left: 0, right: 30, top: 10, bottom: 10 }}>
                <XAxis type="number" domain={[0, 100]} hide />
                <YAxis dataKey="name" type="category" stroke={stealth ? "#64748b" : "#00f7ff"} fontSize={10} width={80} axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: stealth ? '#fff' : '#000', border: stealth ? '1px solid #e2e8f0' : '1px solid #00f7ff', fontSize: '10px', fontFamily: 'monospace' }}
                  cursor={{ fill: stealth ? 'rgba(0,0,0,0.02)' : 'rgba(0, 247, 255, 0.05)' }}
                />
                <Bar dataKey="score" radius={[0, 2, 2, 0]} barSize={20}>
                  {compliance.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={stealth ? '#3b82f6' : (entry.score > 80 ? '#0aff0a' : entry.score > 60 ? '#00f7ff' : '#ff00ff')} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className={`lg:col-span-5 border p-5 rounded-xl flex flex-col relative ${stealth ? 'border-gray-200 bg-white' : 'border-[#00f7ff]/40 bg-black/60 shadow-[inset_0_0_30px_rgba(0,247,255,0.05)]'}`}>
          <h2 className={`text-[10px] md:text-xs font-bold mb-4 flex items-center gap-2 border-b pb-2 uppercase tracking-widest leading-none ${stealth ? 'text-blue-600 border-blue-50' : 'text-[#00f7ff] border-[#00f7ff]/40'}`}>
            <TrendingUp className="w-4 h-4" /> {T('Asset_Vulnerability_Density', 'Resource_Allocation_Heatmap')}
          </h2>
          <div className="flex-1 min-h-[220px]">
             <ResponsiveContainer width="100%" height="100%">
               <RadarChart cx="50%" cy="50%" outerRadius="75%" data={compliance}>
                 <PolarGrid stroke={stealth ? "#e2e8f0" : "#00f7ff"} strokeOpacity={0.2} />
                 <PolarAngleAxis dataKey="name" stroke={stealth ? "#64748b" : "#00f7ff"} fontSize={9} tick={{ fill: stealth ? '#64748b' : '#00f7ff', opacity: 0.7 }} />
                 <Radar name="Status" dataKey="score" stroke={stealth ? "#3b82f6" : "#0aff0a"} fill={stealth ? "#3b82f6" : "#0aff0a"} fillOpacity={0.3} dot={{ r: 2 }} />
               </RadarChart>
             </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Reports Section */}
      <div className={`flex-1 border p-4 md:p-6 rounded-xl flex flex-col min-h-[250px] ${stealth ? 'border-gray-200 bg-white' : 'border-[#00f7ff]/40 bg-black/60'}`}>
        <h2 className={`text-[10px] md:text-xs font-bold mb-4 flex items-center gap-3 border-b pb-3 uppercase tracking-[0.2em] leading-none ${stealth ? 'text-blue-600 border-blue-50' : 'text-[#00f7ff] border-[#00f7ff]/40'}`}>
          <FileText className="w-4 h-4" /> {T('Strategic_Intelligence_Vault', 'System_Audit_Logs')}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className={`p-4 border rounded cursor-pointer transition-all flex flex-col gap-2 ${stealth ? 'border-gray-100 bg-gray-50 hover:bg-white' : 'border-[#00f7ff]/20 bg-white/5 hover:bg-[#00f7ff]/10'}`}>
             <h4 className={`text-[11px] font-bold uppercase ${stealth ? 'text-gray-800' : 'text-[#00f7ff]'}`}>NIS2 Assessment</h4>
             <p className="text-[9px] opacity-40 leading-relaxed italic">Full measured plan for identified entities.</p>
             <button className="mt-2 text-[8px] flex items-center gap-1 uppercase font-bold opacity-60 hover:opacity-100"><Download size={10} /> Export</button>
          </div>
          <div className={`p-4 border rounded cursor-pointer transition-all flex flex-col gap-2 ${stealth ? 'border-gray-100 bg-gray-50 hover:bg-white' : 'border-[#00f7ff]/20 bg-white/5 hover:bg-[#00f7ff]/10'}`}>
             <h4 className={`text-[11px] font-bold uppercase ${stealth ? 'text-gray-800' : 'text-[#00f7ff]'}`}>MITRE TTP Map</h4>
             <p className="text-[9px] opacity-40 leading-relaxed italic">Mapping vectors to known threat actor patterns.</p>
             <button className="mt-2 text-[8px] flex items-center gap-1 uppercase font-bold opacity-60 hover:opacity-100"><Download size={10} /> Export</button>
          </div>
          <div className={`p-4 border rounded cursor-pointer transition-all flex flex-col gap-2 ${stealth ? 'border-gray-100 bg-gray-50 hover:bg-white' : 'border-[#00f7ff]/20 bg-white/5 hover:bg-[#00f7ff]/10'}`}>
             <h4 className={`text-[11px] font-bold uppercase ${stealth ? 'text-gray-800' : 'text-[#00f7ff]'}`}>NIST CSF Report</h4>
             <p className="text-[9px] opacity-40 leading-relaxed italic">Critical infrastructure performance indicators.</p>
             <button className="mt-2 text-[8px] flex items-center gap-1 uppercase font-bold opacity-60 hover:opacity-100"><Download size={10} /> Export</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommandView;
