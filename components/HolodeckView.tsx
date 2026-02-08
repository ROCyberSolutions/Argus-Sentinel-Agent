
import React, { useEffect, useState } from 'react';
import { Asset, Vulnerability } from '../types';
import { Map as MapIcon, Radio, Zap, Server, ShieldAlert, Cpu, Database, Activity, Globe } from 'lucide-react';

interface Props {
  assets: Asset[];
  vulnerabilities: Vulnerability[];
}

const HolodeckView: React.FC<Props> = ({ assets, vulnerabilities }) => {
  const [loc, setLoc] = useState<{lat: number, lng: number} | null>(null);
  const [activeAsset, setActiveAsset] = useState<Asset | null>(null);

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => setLoc({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      () => setLoc({ lat: 37.7749, lng: -122.4194 })
    );
  }, []);

  const getAssetIcon = (type: Asset['type']) => {
    switch(type) {
      case 'SERVER': return <Server size={20} />;
      case 'GATEWAY': return <Globe size={20} />;
      case 'IOT': return <Cpu size={20} />;
      case 'WORKSTATION': return <Activity size={20} />;
      default: return <Database size={20} />;
    }
  };

  return (
    <div className="h-full flex flex-col bg-[#050505] overflow-hidden p-4 md:p-6 relative">
      <div className="flex-none flex flex-wrap justify-between items-center mb-6 gap-4">
        <div>
           <h2 className="vt323 text-4xl md:text-5xl text-[#0aff0a] flex items-center gap-4">
            <MapIcon className="animate-pulse" /> INFRASTRUCTURE_TOPOLOGY_V2
          </h2>
          <p className="text-[10px] font-mono opacity-40 uppercase tracking-widest mt-1">Real-time Digital Twin Synchronization</p>
        </div>
        <div className="text-right text-[10px] opacity-40 font-mono bg-black/40 p-2 border border-white/5 rounded">
          NODE_UPLINK: <span className="text-[#0aff0a]">ENCRYPTED</span> // LAT: {loc?.lat.toFixed(4)} // LNG: {loc?.lng.toFixed(4)}
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 min-h-0">
        {/* Dynamic Topology Map */}
        <div className="lg:col-span-8 border border-[#0aff0a]/20 rounded-xl bg-black/80 relative overflow-hidden group shadow-[inset_0_0_50px_rgba(10,255,10,0.05)]">
          <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
             <div className="w-full h-full" style={{ backgroundImage: 'radial-gradient(#0aff0a 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
          </div>
          
          <div className="absolute inset-0 flex items-center justify-center p-8">
             <div className="relative w-full h-full">
                {/* Simulated Nodes on Map */}
                {assets.map((asset, idx) => {
                  const angle = (idx / assets.length) * 2 * Math.PI;
                  const x = 50 + 35 * Math.PI * Math.cos(angle) / 10;
                  const y = 50 + 35 * Math.PI * Math.sin(angle) / 10;
                  const isCompromised = asset.status === 'COMPROMISED';
                  
                  return (
                    <div 
                      key={asset.id}
                      onClick={() => setActiveAsset(asset)}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 p-4 cursor-pointer transition-all duration-500 z-20
                        ${activeAsset?.id === asset.id ? 'scale-125' : 'hover:scale-110'}
                      `}
                      style={{ left: `${x}%`, top: `${y}%` }}
                    >
                       <div className={`relative p-3 border-2 rounded-lg backdrop-blur-md 
                        ${isCompromised ? 'border-red-500 bg-red-500/10 shadow-[0_0_20px_rgba(239,68,68,0.3)]' : 'border-[#0aff0a]/40 bg-black/60'}
                       `}>
                          <div className={isCompromised ? 'text-red-500' : 'text-[#0aff0a]'}>
                             {getAssetIcon(asset.type)}
                          </div>
                          <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-[8px] font-mono opacity-60 uppercase bg-black/80 px-1">
                             {asset.name}
                          </div>
                       </div>
                       {/* Connection Lines back to center */}
                       <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible -z-10" style={{ width: '200px', height: '200px' }}>
                          <line 
                            x1="50%" y1="50%" x2="0" y2="0" 
                            stroke={isCompromised ? '#ef4444' : '#0aff0a'} 
                            strokeWidth="1" 
                            strokeOpacity="0.1"
                            strokeDasharray="4 4"
                            className="animate-pulse"
                          />
                       </svg>
                    </div>
                  );
                })}

                {/* Central Gateway Node */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                   <div className="p-6 border-4 border-[#0aff0a] rounded-full bg-black/80 shadow-[0_0_40px_rgba(10,255,10,0.2)]">
                      <Radio size={40} className="text-[#0aff0a] animate-pulse" />
                   </div>
                   <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-center">
                      <p className="vt323 text-2xl text-[#0aff0a] leading-none">CORE_UPLINK</p>
                      <p className="text-[8px] opacity-40 font-mono">STATUS: STABLE</p>
                   </div>
                </div>
             </div>
          </div>
        </div>

        {/* Info Sidebar */}
        <div className="lg:col-span-4 flex flex-col gap-4 overflow-hidden">
           {/* Asset Details */}
           <div className="flex-1 terminal-window flex flex-col overflow-hidden border-[#0aff0a]/20">
              <div className="bg-[#0aff0a]/10 text-[#0aff0a] px-3 py-1.5 text-[10px] font-bold border-b border-[#0aff0a]/20 uppercase tracking-widest flex justify-between">
                 <span>Asset_Telemetry</span>
                 <ShieldAlert size={12} />
              </div>
              <div className="flex-1 p-4 overflow-y-auto custom-scroll space-y-4">
                 {activeAsset ? (
                    <div className="animate-in fade-in duration-500">
                       <div className="flex justify-between items-center mb-4 border-b border-white/5 pb-2">
                          <h3 className="vt323 text-3xl text-white leading-none">{activeAsset.name}</h3>
                          <span className={`text-[9px] px-2 py-0.5 rounded font-bold ${activeAsset.status === 'ONLINE' ? 'bg-[#0aff0a] text-black' : 'bg-red-500 text-white'}`}>{activeAsset.status}</span>
                       </div>
                       <div className="grid grid-cols-2 gap-4 text-[10px] font-mono">
                          <div className="space-y-1">
                             <p className="opacity-40 uppercase">Internal_IP</p>
                             <p className="text-white">{activeAsset.ip}</p>
                          </div>
                          <div className="space-y-1">
                             <p className="opacity-40 uppercase">Criticality</p>
                             <p className={activeAsset.criticality === 'HIGH' ? 'text-red-400' : 'text-[#0aff0a]'}>{activeAsset.criticality}</p>
                          </div>
                       </div>
                       <div className="mt-6 pt-4 border-t border-white/5 space-y-4">
                          <div className="flex justify-between items-center">
                             <span className="text-[10px] opacity-40 uppercase">Vulnerability_Index</span>
                             <span className="text-[#ffb000] font-mono">0.023</span>
                          </div>
                          <button className="w-full bg-[#0aff0a]/10 border border-[#0aff0a]/30 text-[#0aff0a] py-2 text-[10px] font-bold uppercase hover:bg-[#0aff0a]/20 transition-all">
                             Deep_Probe_Asset
                          </button>
                       </div>
                    </div>
                 ) : (
                    <div className="h-full flex flex-col items-center justify-center opacity-10 text-center grayscale py-20">
                       <Zap size={48} className="mb-4" />
                       <p className="vt323 text-2xl">SELECT_NODE_FOR_TELEMETRY</p>
                    </div>
                 )}
              </div>
           </div>

           {/* Critical Alerts */}
           <div className="h-40 terminal-window flex flex-col overflow-hidden border-red-500/20 bg-red-500/5">
              <div className="bg-red-500/10 text-red-500 px-3 py-1 text-[10px] font-bold border-b border-red-500/20">CRITICAL_INFRA_ALERTS</div>
              <div className="flex-1 p-3 space-y-2 overflow-y-auto custom-scroll text-[9px] font-mono">
                 {vulnerabilities.filter(v => v.impact === 'CRITICAL').map(v => (
                   <div key={v.id} className="flex gap-2 items-start text-red-400/80">
                      <span className="shrink-0 text-red-500 animate-pulse">[!]</span>
                      <span>Target {v.target} exposed to {v.type}. Immediate isolation recommended.</span>
                   </div>
                 ))}
                 {vulnerabilities.filter(v => v.impact === 'CRITICAL').length === 0 && (
                   <p className="opacity-20 italic text-center py-4">No critical infra breaches detected.</p>
                 )}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default HolodeckView;
