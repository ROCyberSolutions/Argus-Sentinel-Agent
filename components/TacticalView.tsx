
import React, { useState } from 'react';
import { Vulnerability } from '../types';
import { DetailedKaliRecon } from '../services/geminiService';
import { Terminal, ShieldAlert, Copy, Check, Zap, TerminalSquare, Search, Lock, Info, Database, Globe, ShieldCheck, Target, ExternalLink } from 'lucide-react';

interface Props {
  vulns: Vulnerability[];
  isScanning: boolean;
  reconData: DetailedKaliRecon | null;
}

const TacticalView: React.FC<Props> = ({ vulns, isScanning, reconData }) => {
  const [selected, setSelected] = useState<Vulnerability | null>(null);
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'VULNS' | 'INTEL'>('VULNS');

  const copyToClipboard = (text: string) => {
    if (!text) return;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="h-full flex flex-col gap-6 p-6 overflow-hidden animate-in fade-in duration-500 bg-black/10">
      {/* Tabs */}
      <div className="flex gap-10 border-b border-white/5 pb-2 px-2">
         <button 
          onClick={() => setActiveTab('VULNS')} 
          className={`px-4 py-2 vt323 text-3xl transition-all flex items-center gap-3 relative ${activeTab === 'VULNS' ? 'text-[#ffb000]' : 'opacity-30 hover:opacity-100'}`}
         >
           <ShieldAlert size={20}/> VULNERABILITY_SURFACE
           {activeTab === 'VULNS' && <div className="absolute bottom-[-10px] left-0 w-full h-0.5 bg-[#ffb000] shadow-[0_0_8px_#ffb000]" />}
         </button>
         <button 
          onClick={() => setActiveTab('INTEL')} 
          className={`px-4 py-2 vt323 text-3xl transition-all flex items-center gap-3 relative ${activeTab === 'INTEL' ? 'text-cyan-400' : 'opacity-30 hover:opacity-100'}`}
         >
           <Database size={20}/> OSINT_INTELLIGENCE
           {activeTab === 'INTEL' && <div className="absolute bottom-[-10px] left-0 w-full h-0.5 bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />}
         </button>
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        {activeTab === 'VULNS' ? (
          <div className="flex-1 overflow-y-auto custom-scroll pr-3 space-y-3 pb-6">
            {vulns.length === 0 && !isScanning && (
              <div className="h-full flex flex-col items-center justify-center opacity-10 py-20 text-center">
                <ShieldCheck size={80} className="mb-6 stroke-1" />
                <p className="vt323 text-4xl uppercase tracking-[0.2em]">Ready for Analysis</p>
                <p className="text-xs font-mono mt-2 opacity-50">Locked and waiting for operational sweep target</p>
              </div>
            )}
            {vulns.map(v => (
              <div 
                key={v.id} 
                onClick={() => setSelected(v)}
                className={`p-4 border rounded-xl transition-all cursor-pointer group relative overflow-hidden ${
                  selected?.id === v.id ? 'bg-[#ffb000]/10 border-[#ffb000] shadow-[0_0_30px_rgba(255,176,0,0.05)]' : 'border-white/5 bg-white/5 hover:bg-white/10 hover:border-white/20'
                }`}
              >
                <div className="flex justify-between items-center relative z-10">
                  <div className="flex gap-5 items-center">
                    <div className={`w-1.5 h-10 rounded-full ${v.impact === 'CRITICAL' ? 'bg-red-500 animate-pulse' : v.impact === 'HIGH' ? 'bg-orange-500' : 'bg-amber-500'}`} />
                    <div>
                      <h4 className="vt323 text-3xl leading-none text-white group-hover:text-[#ffb000] transition-colors">{v.type}</h4>
                      <div className="flex gap-3 text-[9px] font-mono opacity-40 uppercase mt-2 tracking-tighter">
                        <span className="flex items-center gap-1"><Info size={10}/> Priority: {v.impact}</span>
                        <span className="flex items-center gap-1"><Globe size={10}/> Host: {v.target}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="vt323 text-4xl text-[#0aff0a] drop-shadow-[0_0_5px_rgba(10,255,10,0.3)]">${v.bountyValue.toLocaleString()}</p>
                    <p className="text-[8px] font-mono opacity-20 uppercase">Est. Payout</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto custom-scroll pr-3 space-y-10 pb-10">
             {reconData ? (
               <div className="space-y-8">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="bg-cyan-900/5 border border-cyan-400/10 p-6 rounded-xl">
                       <h5 className="text-cyan-400 vt323 text-3xl mb-4 flex items-center gap-3"><Search size={20}/> RECON_MATCHES</h5>
                       <div className="space-y-3">
                         {reconData.intel.dorking.map((d, i) => (
                           <div key={i} className="text-[11px] opacity-70 border-l border-cyan-400/20 pl-4 py-1">
                             <span className="text-white font-bold block mb-1">{d.query}</span>
                             <span className="italic">{d.finding}</span>
                           </div>
                         ))}
                       </div>
                    </div>
                    <div className="bg-red-500/5 border border-red-500/10 p-6 rounded-xl">
                       <h5 className="text-red-400 vt323 text-3xl mb-4 flex items-center gap-3"><Database size={20}/> BREACHED_RECORDS</h5>
                       {reconData.intel.leaks.length > 0 ? (
                         <div className="space-y-3">
                           {reconData.intel.leaks.map((l, i) => (
                             <div key={i} className="text-[11px] opacity-70 border-l border-red-500/20 pl-4 py-1">
                               <span className="text-white font-bold block mb-1">Source: {l.source}</span>
                               <span>{l.details}</span>
                             </div>
                           ))}
                         </div>
                       ) : <p className="text-[11px] opacity-20 py-10 text-center font-mono">NO LEAKED CREDENTIALS INDEXED</p>}
                    </div>
                  </div>
               </div>
             ) : <div className="h-full flex flex-col items-center justify-center opacity-10 py-20 text-center">
                  <Database size={80} className="mb-6 stroke-1" />
                  <p className="vt323 text-4xl uppercase tracking-[0.2em]">OSINT Matrix Standby</p>
                </div>}
          </div>
        )}
      </div>

      {/* Action/Terminal Console */}
      <div className="h-[42%] flex flex-col overflow-hidden bg-[#0a0a0a] border border-white/10 rounded-2xl relative shadow-2xl">
         <div className="bg-white/5 border-b border-white/5 px-5 py-3 text-[10px] font-bold flex justify-between items-center text-white/50 uppercase tracking-[0.2em]">
            <span className="flex items-center gap-3"><TerminalSquare size={16} className="text-[#ffb000]"/> Argus_Kali_Generator_v2.5</span>
            {selected && <span className="text-[#ffb000] bg-amber-900/20 px-3 py-1 rounded">Asset_Ref: {selected.id}</span>}
         </div>
         <div className="flex-1 p-6 overflow-y-auto custom-scroll">
            {selected ? (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 h-full">
                 <div className="space-y-6">
                    <div className="text-[11px] font-mono leading-relaxed">
                       <p className="text-amber-500 font-bold mb-2 uppercase tracking-widest text-xs flex items-center gap-2">
                        <Info size={14}/> Operational Intel:
                       </p>
                       <p className="text-white/80 border-l-2 border-amber-900/30 pl-4 py-2 italic bg-white/5 rounded-r">
                        {selected.description}
                       </p>
                    </div>
                    <div className="text-[11px] font-mono space-y-3">
                       <p className="text-[#0aff0a] font-bold uppercase tracking-widest text-xs flex items-center gap-2">
                        <ShieldCheck size={14}/> Remediation Blueprint:
                       </p>
                       <p className="text-white/70 pl-4 py-2 bg-[#0aff0a]/5 rounded border-l-2 border-[#0aff0a]/30 leading-normal">
                        {selected.remediation || "No automated patch available. Manual review required."}
                       </p>
                    </div>
                 </div>
                 <div className="flex flex-col gap-4">
                    <div className="flex-1 bg-black p-6 border border-amber-900/40 rounded-xl flex flex-col justify-center relative group transition-all hover:border-[#ffb000]/60">
                        <div className="text-amber-500/30 font-mono absolute top-4 left-4 text-[10px] uppercase font-bold">KALI_CLI_PAYLOAD:</div>
                        <code className="text-[#0aff0a] font-mono text-sm break-all leading-tight bg-black p-2 mt-4 block border-l border-[#0aff0a]/20">
                          {selected.kali_command || "FORGING_OPERATIONAL_PAYLOAD..."}
                        </code>
                        <button 
                           onClick={() => copyToClipboard(selected.kali_command || "")} 
                           className={`absolute top-4 right-4 p-2.5 border rounded-lg transition-all ${copied ? 'text-[#0aff0a] border-[#0aff0a] bg-[#0aff0a]/10' : 'opacity-20 hover:opacity-100 hover:bg-white/5 border-white/20'}`}
                           title="Copy Payload"
                        >
                           {copied ? <Check size={18}/> : <Copy size={18}/>}
                        </button>
                    </div>
                    <div className="text-[9px] font-mono opacity-20 text-right uppercase italic tracking-widest">
                      Verified for: Kali-Rolling_2025 // Secure_Execution: True
                    </div>
                 </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center opacity-10 font-mono text-sm uppercase tracking-[0.4em]">
                 <Target size={40} className="mb-4 animate-pulse" />
                 Acquire entry point for tactical generation
              </div>
            )}
         </div>
      </div>
    </div>
  );
};

export default TacticalView;
