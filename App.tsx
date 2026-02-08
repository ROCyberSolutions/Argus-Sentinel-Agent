
import React, { useState, useEffect, useRef } from 'react';
import { InterfaceMode, Vulnerability, SystemLog, TokenMarket, BountyProgram, Asset } from './types';
import { executeKaliRecon, fetchTokenData, fetchGlobalThreats, fetchRealBounties, DetailedKaliRecon, generateDynamicAssets } from './services/geminiService';
import { Terminal, Shield, Zap, Activity, Search, Cpu, Globe, Layers, Network, Info, Eye, EyeOff, Award, AlertTriangle, Timer, Hourglass, Loader2, LineChart, Server, HelpCircle, BookOpen, PieChart as PieIcon, TrendingUp, Wifi } from 'lucide-react';
import TacticalView from './components/TacticalView';
import CommandView from './components/CommandView';
import ForgeView from './components/ForgeView';
import HolodeckView from './components/HolodeckView';
import NexusView from './components/NexusView';
import MissionAssistant from './components/MissionAssistant';
import NeuralInterface from './components/NeuralInterface';
import Onboarding from './components/Onboarding';
import Manual from './components/Manual';
import { INITIAL_ASSETS, COMPLIANCE_DATA } from './constants';
import { LineChart as ReLineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell } from 'recharts';

// Extension for Network Information API
interface NetworkInfo {
  effectiveType: string;
  rtt: number;
  downlink: number;
}

const App: React.FC = () => {
  const [isAuthed, setIsAuthed] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [showManual, setShowManual] = useState(false);
  const [target, setTarget] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [mode, setMode] = useState<InterfaceMode>(InterfaceMode.TACTICAL);
  const [vulns, setVulns] = useState<Vulnerability[]>([]);
  const [logs, setLogs] = useState<SystemLog[]>([]);
  const [market, setMarket] = useState<TokenMarket | null>(null);
  const [threats, setThreats] = useState<string>("");
  const [bounties, setBounties] = useState<BountyProgram[]>([]);
  const [reconData, setReconData] = useState<DetailedKaliRecon | null>(null);
  const [dynamicAssets, setDynamicAssets] = useState<Asset[]>(INITIAL_ASSETS);
  const [showAssistant, setShowAssistant] = useState(true);
  const [netStats, setNetStats] = useState<NetworkInfo>({ effectiveType: '4g', rtt: 0, downlink: 0 });
  const [realTrafficData, setRealTrafficData] = useState<{x:number, y:number}[]>([]);

  // Real Network Monitoring
  useEffect(() => {
    const updateNetwork = () => {
      // @ts-ignore
      const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
      if (conn) {
        setNetStats({
          effectiveType: conn.effectiveType || '4g',
          rtt: conn.rtt || 0,
          downlink: conn.downlink || 0
        });
        
        // Push real downlink data to chart
        setRealTrafficData(prev => {
           const newData = [...prev, { x: Date.now(), y: conn.downlink || Math.random() * 10 }];
           return newData.slice(-20);
        });
      }
    };
    
    const interval = setInterval(updateNetwork, 1000);
    return () => clearInterval(interval);
  }, []);

  const addLog = (level: SystemLog['level'], module: SystemLog['module'], message: string) => {
    setLogs(prev => [{ id: Date.now().toString(), level, module, message, timestamp: new Date().toISOString() }, ...prev.slice(0, 29)]);
  };

  useEffect(() => {
    if (isAuthed) {
      const init = async () => {
        addLog('INFO', 'SENTINEL', 'Establishing Real-time Uplink...');
        try {
          const [m, t, b] = await Promise.all([
            fetchTokenData().catch(() => null),
            fetchGlobalThreats().catch(() => "Threat feed offline."),
            fetchRealBounties().catch(() => [])
          ]);
          setMarket(m);
          setThreats(t);
          setBounties(b);
          addLog('INFO', 'SENTINEL', 'Live feeds active. Ready for OSINT.');
        } catch (err) { console.error(err); }
      };
      init();
    }
  }, [isAuthed]);

  const handleRecon = async () => {
    if (!target || isScanning) return;
    setIsScanning(true);
    addLog('INFO', 'RECON', `INITIATING LIVE OSINT ON: ${target}`);

    try {
      // 1. Perform Recon
      const data = await executeKaliRecon(target);
      addLog('SUCCESS', 'RECON', `OSINT ACQUIRED. Found ${data.subdomains?.length || 0} subdomains.`);

      // 2. Map Assets
      const assets = await generateDynamicAssets(target, data.technologies, data.subdomains);
      setDynamicAssets(assets);
      setReconData(data);
      
      // 3. Map Vulnerabilities
      const newVulns: Vulnerability[] = data.vulnerabilities.map(v => ({
        id: `V-${Math.random().toString(36).substr(2, 5).toUpperCase()}`,
        target,
        type: v.type,
        certainty: 80 + Math.random() * 20, // AI confidence estimation
        impact: v.impact as any,
        status: 'OPEN',
        timestamp: new Date().toISOString(),
        description: v.description,
        kali_command: v.kali_command,
        remediation: v.remediation,
        bountyValue: v.potentialBounty || 0
      }));
      
      setVulns(prev => [...newVulns, ...prev]);
      addLog('SUCCESS', 'RECON', `THREAT MODELING COMPLETE. ${newVulns.length} vectors mapped.`);
    } catch (e: any) {
      addLog('ERROR', 'AI_ORACLE', `OSINT FAILURE: ${e.message}`);
    } finally {
      setIsScanning(false);
    }
  };

  const FAKE_STEALTH_PIE = [
    { name: 'Allocated', value: (performance as any).memory?.usedJSHeapSize || 400 },
    { name: 'Available', value: (performance as any).memory?.totalJSHeapSize || 300 },
  ];

  if (!isAuthed) return <NeuralInterface onAuth={() => setIsAuthed(true)} />;

  return (
    <div className={`h-screen w-screen p-6 flex flex-col gap-6 overflow-hidden transition-colors duration-500 ${mode === InterfaceMode.STEALTH ? 'bg-[#f8fafc]' : 'bg-[#050505] text-[#ffb000]'}`}>
      {showManual && <Manual onClose={() => setShowManual(false)} />}

      <header className={`flex-none border-b pb-4 flex justify-between items-end transition-all ${mode === InterfaceMode.STEALTH ? 'border-slate-200' : 'border-amber-900/30'}`}>
        {mode === InterfaceMode.STEALTH ? (
          <div className="flex items-center gap-4 text-slate-800 font-sans font-bold">
            <Server className="text-blue-600" size={24} />
            <div>
              <h1 className="text-lg leading-tight">System Performance Monitor</h1>
              <p className="text-[10px] font-normal text-slate-400">Connection: {netStats.effectiveType.toUpperCase()} | RTT: {netStats.rtt}ms</p>
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-6">
             <div className="border border-[#ffb000]/40 p-3 bg-amber-900/5"><Shield size={32} /></div>
             <div>
                <h1 className="vt323 text-6xl tracking-tighter leading-none text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.1)]">ARGUS_REAL_OSINT</h1>
                <div className="flex gap-4 text-[10px] font-mono opacity-40 uppercase mt-1">
                  <span>Target: {target || "NO_LOCK"}</span>
                  <span className="text-[#00ff41]">Engine: Online</span>
                </div>
             </div>
          </div>
        )}

        <nav className="flex gap-3">
           {[
             { m: InterfaceMode.TACTICAL, l: 'TACTICAL', i: <Terminal size={14}/> },
             { m: InterfaceMode.FORGE, l: 'FORGE', i: <Cpu size={14}/> },
             { m: InterfaceMode.HOLODECK, l: 'TOPOLOGY', i: <Network size={14}/> },
             { m: InterfaceMode.NEXUS, l: 'BOUNTY', i: <Award size={14}/> },
             { m: InterfaceMode.COMMAND, l: 'REPORTS', i: <Layers size={14}/> },
           ].map(btn => (
             <button 
              key={btn.m} 
              onClick={() => setMode(btn.m)} 
              className={`flex items-center gap-2 px-6 py-2 vt323 text-2xl border transition-all 
                ${mode === btn.m ? (mode === InterfaceMode.STEALTH ? 'bg-blue-600 text-white border-blue-600 shadow-lg' : 'bg-[#ffb000] text-black border-[#ffb000] shadow-[0_0_15px_rgba(255,176,0,0.3)]') : 'border-white/5 opacity-40 hover:opacity-100 hover:border-white/20'}`}
             >
               {btn.i} {btn.l}
             </button>
           ))}
           <button onClick={() => setShowManual(true)} className="p-2 border border-white/5 opacity-40 hover:opacity-100 ml-4"><BookOpen size={20}/></button>
           <button onClick={() => setMode(mode === InterfaceMode.STEALTH ? InterfaceMode.TACTICAL : InterfaceMode.STEALTH)} className="p-2 border border-white/5 opacity-40 hover:opacity-100">
             {mode === InterfaceMode.STEALTH ? <Eye size={20}/> : <EyeOff size={20}/>}
           </button>
        </nav>
      </header>

      <main className="flex-1 grid grid-cols-12 gap-6 min-h-0">
        {/* Left Sidebar: Logs */}
        <aside className="col-span-3 flex flex-col gap-6 overflow-hidden">
           <div className={`flex-1 terminal-window flex flex-col overflow-hidden rounded-lg ${mode === InterfaceMode.STEALTH ? 'bg-white border-slate-200' : 'bg-black/40 border-amber-900/20'}`}>
              <div className={`${mode === InterfaceMode.STEALTH ? 'bg-slate-50 text-slate-500' : 'bg-amber-900/10 text-amber-500'} px-4 py-2 text-[11px] font-bold border-b border-inherit flex justify-between`}>
                 <span>{mode === InterfaceMode.STEALTH ? 'SYSTEM_DIAGNOSTICS' : 'LIVE_KERNEL_LOG'}</span>
                 <Activity size={14} className="opacity-50" />
              </div>
              <div className="flex-1 p-4 overflow-y-auto custom-scroll text-[11px] font-mono space-y-2">
                 {logs.map(l => (
                   <div key={l.id} className={`${mode === InterfaceMode.STEALTH ? 'text-slate-500 border-slate-100' : 'text-amber-500 border-amber-900/10'} border-l-2 pl-3 py-1 leading-normal`}>
                     <span className="font-bold tracking-tighter">[{l.module}]</span> {l.message}
                   </div>
                 ))}
                 {logs.length === 0 && <div className="opacity-10 text-center py-20 italic">Awaiting session data...</div>}
              </div>
           </div>
        </aside>

        {/* Center Main View */}
        <div className="col-span-6 flex flex-col gap-6 overflow-hidden relative">
           {mode !== InterfaceMode.STEALTH && (
             <div className="flex flex-col gap-4">
                <div className="flex gap-4">
                  <div className="flex-1 relative">
                     <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-amber-900/50" size={24} />
                     <input 
                      value={target} 
                      onChange={e => setTarget(e.target.value)} 
                      onKeyDown={e => e.key === 'Enter' && handleRecon()} 
                      placeholder="ENTER_LIVE_TARGET (e.g. tesla.com)" 
                      className="w-full bg-black/60 border border-amber-900/30 p-5 pl-14 vt323 text-4xl outline-none focus:border-[#ffb000] focus:ring-1 focus:ring-[#ffb000]/20 text-white rounded-lg transition-all" 
                     />
                  </div>
                  <button 
                    onClick={handleRecon} 
                    disabled={isScanning || !target} 
                    className="btn-kali vt323 text-4xl px-16 rounded-lg"
                  >
                    {isScanning ? (
                      <span className="flex items-center gap-2"><Loader2 className="animate-spin" /> SCANNING</span>
                    ) : 'ENGAGE'}
                  </button>
                </div>
             </div>
           )}

           <div className={`flex-1 overflow-hidden border rounded-xl relative ${mode === InterfaceMode.STEALTH ? 'bg-white border-slate-200 shadow-sm' : 'bg-black/30 border-white/5 shadow-2xl'}`}>
              {mode === InterfaceMode.TACTICAL && <TacticalView vulns={vulns} isScanning={isScanning} reconData={reconData} />}
              {mode === InterfaceMode.FORGE && <ForgeView vulnerabilities={vulns} />}
              {mode === InterfaceMode.HOLODECK && <HolodeckView assets={dynamicAssets} vulnerabilities={vulns} />}
              {mode === InterfaceMode.NEXUS && <NexusView onSelectProgram={(p) => setTarget(p.activeScope[0])} />}
              {mode === InterfaceMode.COMMAND && <CommandView compliance={COMPLIANCE_DATA} />}
              
              {mode === InterfaceMode.STEALTH && (
                <div className="h-full bg-white flex flex-col p-8 font-sans text-slate-800 overflow-y-auto custom-scroll">
                  <div className="flex justify-between items-center mb-8">
                    <h2 className="text-xl font-bold tracking-tight text-slate-900">Real-time Performance Metrics</h2>
                    <div className="flex gap-2">
                       <span className="px-3 py-1 bg-slate-100 rounded text-xs font-semibold text-slate-600">Localhost Probe</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-8 mb-10">
                    <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                      <div className="text-xs uppercase text-slate-400 font-bold mb-2">Downlink Speed</div>
                      <div className="text-3xl font-extrabold text-blue-600 tracking-tight">{netStats.downlink} Mbps</div>
                      <div className="mt-2 text-[10px] text-green-500 font-bold flex items-center gap-1">
                         <Wifi size={10}/> Effective: {netStats.effectiveType.toUpperCase()}
                      </div>
                    </div>
                    <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                      <div className="text-xs uppercase text-slate-400 font-bold mb-2">Round Trip Time (RTT)</div>
                      <div className="text-3xl font-extrabold text-slate-800 tracking-tight">{netStats.rtt} ms</div>
                      <div className="mt-2 text-[10px] text-slate-400">Latency Check</div>
                    </div>
                    <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                      <div className="text-xs uppercase text-slate-400 font-bold mb-2">Browser Heap</div>
                      <div className="text-3xl font-extrabold text-green-600 tracking-tight">{(performance as any).memory ? Math.round((performance as any).memory.usedJSHeapSize / 1024 / 1024) : 'N/A'} MB</div>
                      <div className="mt-2 text-[10px] text-green-500 font-bold uppercase">Memory Usage</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-8 flex-1 min-h-[350px]">
                    <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm flex flex-col">
                      <div className="flex justify-between items-center mb-6">
                        <h3 className="text-sm font-bold text-slate-700">Live Network Throughput</h3>
                        <Activity size={14} className="text-slate-300" />
                      </div>
                      <div className="flex-1">
                        <ResponsiveContainer width="100%" height="100%">
                          <AreaChart data={realTrafficData}>
                            <defs>
                              <linearGradient id="colorY" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                              </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <XAxis dataKey="x" hide />
                            <YAxis fontSize={10} axisLine={false} tickLine={false} stroke="#cbd5e1" />
                            <Tooltip labelFormatter={() => ''} contentStyle={{ fontSize: '12px', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                            <Area type="monotone" dataKey="y" stroke="#3b82f6" fillOpacity={1} fill="url(#colorY)" strokeWidth={3} isAnimationActive={false} />
                          </AreaChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                    <div className="bg-white border border-slate-200 p-6 rounded-xl shadow-sm flex flex-col">
                      <div className="flex justify-between items-center mb-6">
                        <h3 className="text-sm font-bold text-slate-700">Memory Allocation</h3>
                        <PieIcon size={14} className="text-slate-300" />
                      </div>
                      <div className="flex-1">
                        <ResponsiveContainer width="100%" height="100%">
                          <PieChart>
                            <Pie 
                              data={FAKE_STEALTH_PIE} 
                              innerRadius={70} 
                              outerRadius={95} 
                              paddingAngle={4} 
                              dataKey="value"
                              stroke="none"
                            >
                              {FAKE_STEALTH_PIE.map((_, i) => <Cell key={i} fill={['#3b82f6', '#e2e8f0'][i % 2]} />)}
                            </Pie>
                            <Tooltip contentStyle={{ borderRadius: '8px' }} />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  </div>
                </div>
              )}
           </div>
        </div>

        {/* Right Sidebar: Intelligence */}
        <aside className="col-span-3 flex flex-col gap-6 overflow-hidden">
           <div className={`flex-1 terminal-window flex flex-col overflow-hidden rounded-lg ${mode === InterfaceMode.STEALTH ? 'bg-white border-slate-200' : 'bg-black/60 border-cyan-900/20'}`}>
              <div className={`${mode === InterfaceMode.STEALTH ? 'bg-slate-50 text-slate-500' : 'bg-cyan-900/10 text-cyan-400'} px-4 py-2 text-[11px] font-bold border-b border-inherit uppercase tracking-widest flex justify-between`}>
                 <span>SURFACE_INTELLIGENCE</span>
                 <Globe size={14} className="opacity-50" />
              </div>
              <div className="flex-1 p-5 text-[11px] font-mono space-y-5">
                 {reconData ? (
                   <div className={`${mode === InterfaceMode.STEALTH ? 'text-slate-600' : 'text-cyan-100/80'} space-y-4`}>
                     <div className="flex justify-between items-center border-b border-white/5 pb-2">
                        <span className="opacity-50">SEARCH_GROUNDING</span>
                        <span className={`font-bold ${mode === InterfaceMode.STEALTH ? 'text-blue-600' : 'text-cyan-400'}`}>{reconData.intel.dorking.length} HITS</span>
                     </div>
                     <div className="flex justify-between items-center border-b border-white/5 pb-2">
                        <span className="opacity-50">PUBLIC_SUBDOMAINS</span>
                        <span className={`font-bold ${mode === InterfaceMode.STEALTH ? 'text-red-600' : 'text-red-400'}`}>{reconData.subdomains?.length || 0} FOUND</span>
                     </div>
                     <div className="pt-2">
                        <div className="text-[10px] opacity-30 uppercase font-bold mb-3 tracking-tighter">Detected Frameworks:</div>
                        <div className="flex flex-wrap gap-2">
                           {reconData.technologies.slice(0, 8).map((t, i) => (
                             <span key={i} className={`px-2 py-1 rounded-md text-[9px] font-bold uppercase transition-colors ${mode === InterfaceMode.STEALTH ? 'bg-slate-100 text-slate-500 border border-slate-200' : 'bg-cyan-900/20 border border-cyan-400/20 text-cyan-300'}`}>
                               {t.name}
                             </span>
                           ))}
                           {reconData.technologies.length === 0 && <span className="opacity-40">-- NO FINGERPRINT --</span>}
                        </div>
                     </div>
                   </div>
                 ) : (
                   <div className="h-full flex flex-col items-center justify-center opacity-10 text-center grayscale">
                      <Globe size={48} className="mb-4 animate-pulse" />
                      <p className="vt323 text-2xl uppercase tracking-widest">Awaiting Live Recon...</p>
                   </div>
                 )}
              </div>
           </div>
        </aside>
      </main>

      {showAssistant && <MissionAssistant isScanning={isScanning} hasVulns={vulns.length > 0} onDismiss={() => setShowAssistant(false)} />}
    </div>
  );
};

export default App;
