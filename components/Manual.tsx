
import React, { useState } from 'react';
import { Book, ChevronRight, Zap, Shield, Terminal, Globe, HelpCircle, X } from 'lucide-react';

interface Props {
  onClose: () => void;
}

const Manual: React.FC<Props> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState<'BASICS' | 'MODES' | 'COMMANDS'>('BASICS');

  const tabs = [
    { id: 'BASICS', label: '01_BASICS', icon: <Book size={14} /> },
    { id: 'MODES', label: '02_SYSTEM_MODES', icon: <Globe size={14} /> },
    { id: 'COMMANDS', label: '03_CLI_SYNTAX', icon: <Terminal size={14} /> },
  ];

  return (
    <div className="absolute inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 lg:p-12 animate-slide-in-left">
      <div className="w-full max-w-4xl h-full max-h-[700px] neon-border-green bg-black flex flex-col relative overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center p-4 border-b border-[#0aff0a] bg-[#0aff0a]/10">
          <div className="flex items-center gap-3">
            <HelpCircle className="text-[#0aff0a] animate-pulse" />
            <h2 className="vt323 text-3xl tracking-widest uppercase">Argus_v2.5_Manual.pdf</h2>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-[#0aff0a] hover:text-black transition-colors border border-[#0aff0a]">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
          {/* Sidebar */}
          <div className="w-full md:w-64 border-b md:border-b-0 md:border-r border-[#0aff0a]/30 p-4 space-y-2 bg-black/40">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`w-full flex items-center gap-3 px-3 py-2 text-xs font-bold transition-all border ${
                  activeTab === tab.id ? 'bg-[#0aff0a] text-black border-[#0aff0a]' : 'border-transparent hover:border-[#0aff0a]/40 text-[#0aff0a]'
                }`}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
            <div className="mt-8 p-3 border border-[#0aff0a]/20 opacity-40 text-[9px] font-mono leading-tight italic">
              "In memory of those who saw the packet before it hit the wire."
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 p-6 overflow-y-auto font-mono text-sm leading-relaxed scrollbar-thin scrollbar-thumb-[#0aff0a]/20">
            {activeTab === 'BASICS' && (
              <div className="space-y-6 animate-slide-in-left">
                <section>
                  <h3 className="text-[#0aff0a] font-bold border-b border-[#0aff0a]/20 mb-2 flex items-center gap-2"><Zap size={16}/> SYSTEM_PURPOSE</h3>
                  <p className="text-xs opacity-80">
                    ARGUS is a fully autonomous cybersecurity guardian designed to operate in zero-trust environments. 
                    It bridges the gap between AI-driven threat intelligence and real-time network defense.
                  </p>
                </section>
                <section>
                  <h3 className="text-[#0aff0a] font-bold border-b border-[#0aff0a]/20 mb-2 flex items-center gap-2"><Shield size={16}/> CORE_LOGIC</h3>
                  <ul className="text-[11px] space-y-2 opacity-70">
                    <li className="flex gap-2"><ChevronRight size={12} className="shrink-0 text-[#0aff0a]"/> Sentinel monitors the raw kernel log stream for anomalies.</li>
                    <li className="flex gap-2"><ChevronRight size={12} className="shrink-0 text-[#0aff0a]"/> Oracle (Gemini AI) analyzes events and maps them to MITRE ATT&CK.</li>
                    <li className="flex gap-2"><ChevronRight size={12} className="shrink-0 text-[#0aff0a]"/> Prophet calculates asset criticality and compliance gaps.</li>
                  </ul>
                </section>
              </div>
            )}

            {activeTab === 'MODES' && (
              <div className="space-y-4 animate-slide-in-left">
                <div className="p-3 border border-[#0aff0a]/30 bg-[#0aff0a]/5">
                  <h4 className="text-[#0aff0a] font-bold text-xs uppercase mb-1">Tactical Mode</h4>
                  <p className="text-[10px] opacity-70 italic">Default operational view. Manage vulnerabilities and monitor live kernel streams.</p>
                </div>
                <div className="p-3 border border-[#00f7ff]/30 bg-[#00f7ff]/5">
                  <h4 className="text-[#00f7ff] font-bold text-xs uppercase mb-1">Command Mode</h4>
                  <p className="text-[10px] opacity-70 italic">CISO-level dashboards. Track NIS2/NIST compliance and enterprise risk metrics.</p>
                </div>
                <div className="p-3 border border-[#ff00ff]/30 bg-[#ff00ff]/5">
                  <h4 className="text-[#ff00ff] font-bold text-xs uppercase mb-1">Holodeck Mode</h4>
                  <p className="text-[10px] opacity-70 italic">Visual 3D network topology. Monitor asset health and threat movement in real-time.</p>
                </div>
              </div>
            )}

            {activeTab === 'COMMANDS' && (
              <div className="space-y-4 animate-slide-in-left">
                <table className="w-full text-left text-[11px] font-mono">
                  <thead className="text-[#0aff0a] border-b border-[#0aff0a]/30">
                    <tr>
                      <th className="py-2">COMMAND</th>
                      <th className="py-2">FUNCTION</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#0aff0a]/10">
                    <tr><td className="py-2 font-bold text-[#0aff0a]">/analyze</td><td>Analyze current log buffer via Gemini AI</td></tr>
                    <tr><td className="py-2 font-bold text-[#0aff0a]">/whois [IP]</td><td>Fetch internal asset registry details</td></tr>
                    <tr><td className="py-2 font-bold text-[#0aff0a]">/patch [ID]</td><td>Apply emergency virtual patch to vulnerability</td></tr>
                    <tr><td className="py-2 font-bold text-[#0aff0a]">/export-nis2</td><td>Generate strategic compliance report</td></tr>
                    <tr><td className="py-2 font-bold text-[#0aff0a]">/clear</td><td>Flush the current terminal log buffer</td></tr>
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
        
        {/* Footer info */}
        <div className="p-2 bg-[#0aff0a]/5 border-t border-[#0aff0a]/30 text-[9px] font-mono flex justify-between opacity-60 px-4 uppercase">
          <span>Auth: Sec_Root_Operator</span>
          <span>Argus OS v2.5.0-Release-2024</span>
        </div>
      </div>
    </div>
  );
};

export default Manual;
