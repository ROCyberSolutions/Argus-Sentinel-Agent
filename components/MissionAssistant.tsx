
import React from 'react';
import { Terminal, Shield, Zap, Target, Award, ChevronRight, Info, Search } from 'lucide-react';

interface Props {
  isScanning: boolean;
  hasVulns: boolean;
  onDismiss: () => void;
}

const MISSION_STEPS = [
  {
    title: "OP_01: INICJACJA ZWIADU",
    instruction: "Wpisz adres domeny (np. google.com lub nasa.gov) w polu 'Surface_Recon' po lewej i naciśnij Enter. Rozpoczniemy zwiad AI w czasie rzeczywistym.",
    icon: <Search className="text-[#0aff0a]" />,
    targetId: "recon-box"
  },
  {
    title: "OP_02: ANALIZA DANYCH",
    instruction: "System przeszukuje teraz Google Search i bazy danych. Obserwuj Kernel_Buffer, aby zobaczyć jakie technologie (Tech Stack) i błędy wykrywa Argus.",
    icon: <Terminal className="text-[#0aff0a]" />,
    targetId: "log-box"
  },
  {
    title: "OP_03: MACIERZ TAKTYCZNA",
    instruction: "Zwiad zakończony! Kliknij na wykrytą podatność w liście poniżej, aby zobaczyć szczegółowy raport techniczny i estymację Bug Bounty.",
    icon: <Target className="text-[#0aff0a]" />
  },
  {
    title: "OP_04: REMEDIACJA I RAPORT",
    instruction: "Możesz teraz 'Wdrożyć Łatkę' (Deploy Remediation) - AI wygeneruje realny kod naprawczy, lub 'Zgłosić do Nexusa', aby zarobić kredyty.",
    icon: <Award className="text-[#0aff0a]" />
  }
];

// Fixed TypeScript error: Removed unused currentStep prop from MissionAssistant as it is calculated internally.
const MissionAssistant: React.FC<Props> = ({ isScanning, hasVulns, onDismiss }) => {
  // Logic to determine which step to show based on app state
  let stepIdx = 0;
  if (isScanning) stepIdx = 1;
  else if (hasVulns) stepIdx = 2;
  // If user has selected a vuln, we could move to 3, but for now we keep it simple

  const step = MISSION_STEPS[stepIdx];

  return (
    <div className="fixed bottom-14 right-6 z-[150] w-80 animate-in slide-in-from-right duration-500">
      <div className="border-2 border-[#0aff0a] bg-black/90 backdrop-blur-md p-4 shadow-[0_0_30px_rgba(10,255,10,0.2)] relative">
        <div className="absolute -top-3 -left-3 bg-[#0aff0a] text-black p-1">
          <Info size={16} />
        </div>
        
        <div className="flex items-center gap-3 mb-3 border-b border-[#0aff0a]/30 pb-2">
          <div className="animate-pulse">{step.icon}</div>
          <h3 className="vt323 text-xl text-[#0aff0a] uppercase tracking-widest">{step.title}</h3>
        </div>
        
        <p className="text-[11px] font-mono leading-relaxed text-[#0aff0a]/80 mb-4 italic">
          "{step.instruction}"
        </p>

        <div className="flex justify-between items-center">
          <div className="flex gap-1">
            {MISSION_STEPS.map((_, i) => (
              <div key={i} className={`h-1 w-3 rounded-full ${i === stepIdx ? 'bg-[#0aff0a]' : 'bg-[#0aff0a]/20'}`} />
            ))}
          </div>
          <button onClick={onDismiss} className="text-[9px] uppercase font-bold opacity-40 hover:opacity-100 transition-opacity">
            Ukryj Asystenta
          </button>
        </div>
      </div>
      
      {/* Visual Pointer to target element if possible */}
      <style>{`
        @keyframes pulse-border {
          0% { border-color: rgba(10, 255, 10, 0.2); box-shadow: 0 0 0 rgba(10, 255, 10, 0); }
          50% { border-color: rgba(10, 255, 10, 1); box-shadow: 0 0 15px rgba(10, 255, 10, 0.4); }
          100% { border-color: rgba(10, 255, 10, 0.2); box-shadow: 0 0 0 rgba(10, 255, 10, 0); }
        }
        #${step.targetId} {
          animation: pulse-border 2s infinite;
          border-width: 2px !important;
        }
      `}</style>
    </div>
  );
};

export default MissionAssistant;
