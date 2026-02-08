
import React, { useState } from 'react';
import { Vulnerability } from '../types';
import { generateRealAttackPath, generateRemediationStrategy } from '../services/geminiService';
import { Zap, ShieldAlert, Target, Terminal, Download, FileText, Globe, Loader2, Cpu, Code2, ShieldCheck, Sword } from 'lucide-react';

interface Props {
  vulnerabilities: Vulnerability[];
  stealth?: boolean;
}

const ForgeView: React.FC<Props> = ({ vulnerabilities, stealth }) => {
  const [selectedVuln, setSelectedVuln] = useState<Vulnerability | null>(null);
  const [output, setOutput] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [forgeMode, setForgeMode] = useState<'ATTACK' | 'DEFENSE'>('ATTACK');

  const T = (h: string, c: string) => stealth ? c : h;

  const handleSynthesize = async (v: Vulnerability) => {
    setSelectedVuln(v);
    setOutput(null);
    setLoading(true);
    
    try {
      if (forgeMode === 'ATTACK') {
        const result = await generateRealAttackPath(`${v.type} targeting ${v.target}. Impact: ${v.impact}.`);
        setOutput(result);
      } else {
        const result = await generateRemediationStrategy(`${v.type} on target ${v.target}. Impact: ${v.impact}.`);
        setOutput(result);
      }
    } catch (e) {
      setOutput("SYNTHESIS_ERROR: Operational failure during AI generation.");
    } finally {
      setLoading(false);
    }
  };

  const activeVulns = vulnerabilities.filter(v => v.status !== 'REMEDIATED');

  return (
    <div className={`h-full flex flex-col gap-4 p-2 md:p-6 animate-in fade-in duration-500 overflow-hidden ${stealth ? 'bg-white' : 'bg-black/20'}`}>
      
      <div className={`flex-none flex flex-wrap justify-between items-center border-b pb-4 gap-4 ${stealth ? 'border-gray-200' : 'border-[#ff00ff]/30'}`}>
        <div>
          <h2 className={`flex items-center gap-3 uppercase tracking-widest leading-none font-bold ${stealth ? 'text-gray-800 text-xl' : 'vt323 text-5xl text-[#ff00ff]'}`}>
             {stealth ? <Code2 className="text-blue-500" /> : <Cpu className="text-[#ff00ff]" />} 
             {T('Adversary_Emulation_Forge', 'Security_Compliance_Scanner')}
          </h2>
          <p className="text-[9px] md:text-[10px] font-mono opacity-40 uppercase mt-1 tracking-tighter">
            {T('Synthesizing offensive and defensive strategies...', 'Analyzing software patterns for technical debt...')}
          </p>
        </div>

        {/* Mode Switcher */}
        {!stealth && (
          <div className="flex bg-black/40 border border-[#ff00ff]/30 p-1 rounded-lg">
            <button 
              onClick={() => { setForgeMode('ATTACK'); setOutput(null); }}
              className={`flex items-center gap-2 px-4 py-1.5 vt323 text-2xl transition-all ${forgeMode === 'ATTACK' ? 'bg-red-500 text-white' : 'opacity-40 hover:opacity-100'}`}
            >
              <Sword size={16} /> OFFENSE
            </button>
            <button 
              onClick={() => { setForgeMode('DEFENSE'); setOutput(null); }}
              className={`flex items-center gap-2 px-4 py-1.5 vt323 text-2xl transition-all ${forgeMode === 'DEFENSE' ? 'bg-[#0aff0a] text-black' : 'opacity-40 hover:opacity-100'}`}
            >
              <ShieldCheck size={16} /> DEFENSE
            </button>
          </div>
        )}
      </div>

      <div className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-6 overflow-hidden min-h-0">
        
        {/* Targets List */}
        <div className={`md:col-span-4 flex flex-col gap-4 overflow-hidden border rounded-xl p-4 ${stealth ? 'border-gray-200 bg-gray-50' : 'border-white/5 bg-black/40'}`}>
          <h3 className={`text-[10px] font-bold border-b mb-3 pb-2 flex items-center justify-between uppercase tracking-widest ${stealth ? 'text-gray-500 border-gray-200' : 'text-white border-white/10'}`}>
            {T('Emulation_Queue', 'Analysis_Queue')}
            {stealth ? <Globe size={12} className="text-blue-500" /> : (forgeMode === 'ATTACK' ? <ShieldAlert size={12} className="text-[#ff00ff]" /> : <ShieldCheck size={12} className="text-[#0aff0a]" />)}
          </h3>
          <div className="flex-1 overflow-y-auto custom-scroll space-y-2 pr-1">
            {activeVulns.map(v => (
              <div 
                key={v.id} 
                onClick={() => handleSynthesize(v)}
                className={`p-3 border rounded-lg cursor-pointer transition-all flex flex-col gap-1 group
                  ${selectedVuln?.id === v.id 
                    ? (stealth ? 'bg-blue-600 border-blue-600 text-white' : (forgeMode === 'ATTACK' ? 'bg-[#ff00ff]/10 border-[#ff00ff]' : 'bg-[#0aff0a]/10 border-[#0aff0a]')) 
                    : (stealth ? 'border-gray-100 bg-white hover:border-blue-400' : 'border-white/5 bg-white/5 hover:border-white/20')}`}
              >
                <div className="flex justify-between items-center">
                  <span className={`text-[9px] font-mono ${selectedVuln?.id === v.id ? 'text-white opacity-60' : (stealth ? 'text-blue-500' : 'text-amber-500')}`}>{v.id}</span>
                  <span className={`text-[8px] font-bold px-2 py-0.5 rounded ${v.impact === 'CRITICAL' ? 'bg-red-500 text-white' : 'bg-black/20 text-white/40'}`}>
                    {v.impact}
                  </span>
                </div>
                <p className="text-[11px] font-bold truncate uppercase transition-colors">{v.type}</p>
                <p className="text-[9px] opacity-30 font-mono truncate">{v.target}</p>
              </div>
            ))}
            {activeVulns.length === 0 && (
              <div className="h-full flex flex-col items-center justify-center opacity-10 gap-4 py-8 text-center">
                <Target size={48} />
                <p className="text-xs uppercase tracking-tighter font-mono">Buffer empty. Perform reconnaissance.</p>
              </div>
            )}
          </div>
        </div>

        {/* Result Display */}
        <div className={`md:col-span-8 border rounded-xl flex flex-col overflow-hidden relative ${stealth ? 'border-gray-200 bg-white' : (forgeMode === 'ATTACK' ? 'border-[#ff00ff]/30 bg-black/60' : 'border-[#0aff0a]/30 bg-black/60')}`}>
            <div className={`flex justify-between items-center p-3 md:p-4 border-b ${stealth ? 'bg-gray-50 border-gray-100' : (forgeMode === 'ATTACK' ? 'bg-[#ff00ff]/5 border-[#ff00ff]/20' : 'bg-[#0aff0a]/5 border-[#0aff0a]/20')}`}>
              <h2 className={`text-[10px] font-bold flex items-center gap-2 uppercase tracking-widest leading-none ${stealth ? 'text-gray-800' : (forgeMode === 'ATTACK' ? 'text-[#ff00ff]' : 'text-[#0aff0a]')}`}>
                <Terminal size={14} /> {T('Forge_Output_Buffer', 'Technical_Documentation')}
              </h2>
              {output && !loading && (
                <button className={`text-[8px] flex items-center gap-1 transition-all font-mono border px-2 py-0.5 rounded ${stealth ? 'border-gray-200 hover:bg-gray-100 text-gray-500' : (forgeMode === 'ATTACK' ? 'border-[#ff00ff]/40 text-[#ff00ff]' : 'border-[#0aff0a]/40 text-[#0aff0a]')}`}>
                  <Download size={10} /> {T('EXPORT_REPORT', 'SAVE_DOCS')}
                </button>
              )}
            </div>
            
            <div className="flex-1 p-4 md:p-6 font-mono text-[10px] md:text-[11px] overflow-y-auto custom-scroll">
              {loading ? (
                <div className="h-full flex flex-col items-center justify-center gap-6">
                   <div className="relative">
                      <div className={`w-16 h-16 md:w-20 md:h-20 border-2 rounded-full animate-spin ${stealth ? 'border-blue-600' : (forgeMode === 'ATTACK' ? 'border-[#ff00ff]' : 'border-[#0aff0a]')} border-t-transparent`} />
                      <Zap className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse ${stealth ? 'text-blue-500' : (forgeMode === 'ATTACK' ? 'text-[#ff00ff]' : 'text-[#0aff0a]')}`} size={24} />
                   </div>
                   <div className="text-center">
                     <p className={`uppercase tracking-widest animate-pulse font-bold ${stealth ? 'text-blue-600' : (forgeMode === 'ATTACK' ? 'text-[#ff00ff] vt323 text-3xl' : 'text-[#0aff0a] vt323 text-3xl')}`}>
                       {forgeMode === 'ATTACK' ? T('Synthesizing Attack Path...', 'Analyzing Security Loops...') : T('Synthesizing Remediation Patch...', 'Generating Audit Strategy...')}
                     </p>
                     <p className="text-[9px] opacity-40 mt-2 uppercase">Propelling through Google Search Grounding feeds...</p>
                   </div>
                </div>
              ) : output ? (
                <div className="space-y-4 animate-in slide-in-from-left duration-700">
                  <div className={`p-3 border-l-4 rounded-r ${stealth ? 'bg-blue-50 border-blue-600' : (forgeMode === 'ATTACK' ? 'bg-[#ff00ff]/5 border-[#ff00ff]' : 'bg-[#0aff0a]/5 border-[#0aff0a]')}`}>
                     <p className="text-[9px] opacity-50 uppercase font-bold tracking-tighter">AI Output for Vector {selectedVuln?.id}</p>
                     <p className={`text-sm font-bold uppercase tracking-widest mt-1 ${stealth ? 'text-blue-800' : (forgeMode === 'ATTACK' ? 'text-[#ff00ff] vt323 text-2xl' : 'text-[#0aff0a] vt323 text-2xl')}`}>{selectedVuln?.type}</p>
                  </div>
                  <div className={`prose prose-invert max-w-none text-xs leading-relaxed ${stealth ? 'text-gray-700' : 'text-white/80'}`}>
                    <pre className={`whitespace-pre-wrap font-mono p-4 border rounded ${stealth ? 'bg-gray-50' : 'bg-black/40 border-white/5 text-[#0aff0a]'}`}>
                      {output}
                    </pre>
                  </div>
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center opacity-10 gap-4 text-center">
                  <FileText size={80} />
                  <p className={`uppercase tracking-widest ${stealth ? 'text-gray-400 font-bold' : 'vt323 text-2xl'}`}>Awaiting operative directive</p>
                </div>
              )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default ForgeView;
