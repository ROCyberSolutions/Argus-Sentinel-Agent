
import React, { useEffect, useRef, useState } from 'react';
import { User, Activity, Fingerprint, Scan, ShieldCheck, X, Cpu, VideoOff, AlertCircle, Terminal as TerminalIcon, Globe, Lock, Zap } from 'lucide-react';

interface Props {
  onAuth: () => void;
}

const NeuralInterface: React.FC<Props> = ({ onAuth }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [authed, setAuthed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);

  const asciiLogo = `
   ▄▄▄· ▄▄▄        ▄▄ •  ▄• ▄▌.▄▄ · 
  ▐█ ▀█ ▀▄ █·      ▐█ ▀ ▪█▪██▌▐█ ▀. 
  ▄█▀▀█ ▐▀▀▄       ▄█ ▀█▄█▌▐█▌▄▀▀▀█▄
  ▐█ ▪▐▌▐█•█▌      ▐█▄▪▐█▐█▄█▌▐█▄▪▐█
   ▀  ▀ .▀  ▀       ·▀▀▀  ▀▀▀  ▀▀▀▀ 
  `;

  useEffect(() => {
    async function setupCamera() {
      try {
        if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
          throw new Error("API_NOT_FOUND");
        }
        const stream = await navigator.mediaDevices.getUserMedia({ 
          video: { facingMode: 'user' } 
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err: any) {
        setCameraError('SENSOR_OFFLINE');
      }
    }
    setupCamera();

    return () => {
      if (videoRef.current && videoRef.current.srcObject) {
        (videoRef.current.srcObject as MediaStream).getTracks().forEach(t => t.stop());
      }
    };
  }, []);

  const handleAuth = () => {
    setLoading(true);
    setTimeout(() => {
      setAuthed(true);
      setLoading(false);
      setTimeout(onAuth, 1200);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-[500] bg-[#000000] overflow-hidden flex flex-col font-mono selection:bg-[#ff00ff] selection:text-white">
      {/* 90s Dithered/Scanline Background */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div className="absolute inset-0 bg-[radial-gradient(#333_1px,transparent_1px)] [background-size:16px_16px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#ff00ff11] to-transparent animate-pulse" />
      </div>

      {/* Retro Top Bar */}
      <div className="bg-[#c0c0c0] text-black h-8 flex items-center justify-between px-2 border-b-2 border-white shadow-[inset_-1px_-1px_0_#808080]">
        <div className="flex items-center gap-2 font-bold text-xs">
          <div className="bg-blue-800 p-1 rounded-sm"><ShieldCheck size={12} className="text-white"/></div>
          ARGUS_BOOT_LOADER.EXE
        </div>
        <div className="flex gap-1">
          <div className="w-4 h-4 bg-[#c0c0c0] border-2 border-white border-r-[#808080] border-b-[#808080] flex items-center justify-center text-[8px] font-bold">_</div>
          <div className="w-4 h-4 bg-[#c0c0c0] border-2 border-white border-r-[#808080] border-b-[#808080] flex items-center justify-center text-[8px] font-bold">X</div>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-6 relative">
        {/* Massive ASCII LOGO */}
        <pre className="text-[#0aff0a] text-[6px] md:text-[10px] leading-none mb-8 animate-pulse font-bold tracking-tighter drop-shadow-[0_0_10px_#0aff0a44]">
          {asciiLogo}
        </pre>

        {/* System Definition Card */}
        <div className="max-w-2xl w-full bg-black border-2 border-[#ff00ff] p-6 shadow-[8px_8px_0_#ff00ff44] relative mb-12">
          <div className="absolute -top-3 left-6 bg-black px-3 text-[#ff00ff] text-xs font-bold uppercase tracking-[0.3em]">
            SYSTEM_IDENTITY_PROBE
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h1 className="vt323 text-5xl text-[#0aff0a] leading-none uppercase">Argus Sentinel Agent</h1>
              <p className="text-xs text-white/70 leading-relaxed uppercase">
                The ultimate autonomous adversary emulation engine. 
                <br/><br/>
                <span className="text-[#ffb000]">INTELLIGENCE:</span> PASIVE OSINT & LIVE SEARCH GROUNDING.<br/>
                <span className="text-[#00f7ff]">OFFENSE:</span> AUTOMATED VULNERABILITY DISCOVERY & KALI FORGE.<br/>
                <span className="text-[#ff00ff]">PROFIT:</span> REAL-TIME BUG BOUNTY TRACKING & REWARDS.
              </p>
            </div>

            <div className="flex flex-col items-center justify-center border-l border-white/10 pl-0 md:pl-8">
              <div className="relative w-32 h-32 mb-4">
                 <div className="absolute inset-0 border border-[#0aff0a] rounded-full animate-spin-slow opacity-20" />
                 <div className="absolute inset-0 flex items-center justify-center">
                    <Scan className="text-[#0aff0a] animate-pulse" size={48} />
                 </div>
              </div>
              <p className="text-[10px] text-[#0aff0a] font-bold animate-flicker">READY_FOR_NEURAL_LINK</p>
            </div>
          </div>
        </div>

        {/* Login Form Style */}
        <div className="flex flex-col gap-4 w-full max-w-xs animate-in slide-in-from-bottom duration-1000">
          <div className="space-y-1">
            <div className="flex justify-between text-[10px] uppercase font-bold text-[#ffb000]">
              <span>Handshake: Secure</span>
              <span>Enc: AES-256</span>
            </div>
            <button 
              onClick={handleAuth}
              disabled={loading || authed}
              className={`w-full py-4 vt323 text-4xl uppercase transition-all relative overflow-hidden group
                ${authed ? 'bg-[#0aff0a] text-black' : 'bg-transparent border-2 border-[#0aff0a] text-[#0aff0a] hover:bg-[#0aff0a] hover:text-black'}
              `}
            >
              {loading ? (
                <div className="flex items-center justify-center gap-3">
                  <Loader2 size={24} className="animate-spin" />
                  INITIALIZING...
                </div>
              ) : authed ? (
                'ACCESS_GRANTED'
              ) : (
                'ENTER_THE_VOID'
              )}
              {!loading && !authed && <div className="absolute inset-0 bg-white/5 -translate-x-full group-hover:translate-x-0 transition-transform duration-500" />}
            </button>
          </div>
          
          <div className="flex items-center gap-4 justify-center opacity-40">
            <Globe size={14} className="text-[#00f7ff]" />
            <div className="h-px flex-1 bg-white/10" />
            <Lock size={14} className="text-[#ff00ff]" />
          </div>
          
          <p className="text-[9px] text-center opacity-30 uppercase tracking-[0.2em]">
            Unauthorized access will result in immediate counter-intrusion measures.
          </p>
        </div>
      </div>

      {/* Footer Info */}
      <div className="bg-black border-t-2 border-[#ff00ff33] p-4 flex justify-between items-center text-[10px] font-bold uppercase tracking-widest text-[#ff00ff]">
        <div className="flex gap-8">
           <span className="flex items-center gap-2"><div className="w-2 h-2 bg-[#0aff0a] rounded-full animate-pulse"/> UPLINK_STABLE</span>
           <span className="opacity-50">NODE: 0x88F2...A1</span>
        </div>
        <div>
           © 1994-2025 ARGUS_CYBER_SYSTEMS
        </div>
      </div>

      {/* CRT SCANLINES & OVERLAY */}
      <div className="absolute inset-0 pointer-events-none z-[1000]">
         <div className="w-full h-full bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]"/>
      </div>

      <style>{`
        @keyframes flicker {
          0% { opacity: 1; }
          50% { opacity: 0.8; }
          100% { opacity: 1; }
        }
        .animate-flicker { animation: flicker 0.1s infinite; }
        .animate-spin-slow { animation: spin 8s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
};

const Loader2 = ({ size, className }: { size: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M21 12a9 9 0 1 1-6.219-8.56" />
  </svg>
);

export default NeuralInterface;
