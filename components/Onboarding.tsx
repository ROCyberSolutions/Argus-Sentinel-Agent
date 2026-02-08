
import React, { useState } from 'react';
import { ChevronRight, Shield, Zap, Target, Terminal, Award, X, Search, Lock, Globe } from 'lucide-react';

interface Step {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const STEPS: Step[] = [
  {
    title: "OPERATIVE PROTOCOL",
    description: "Argus to autonomiczny agent cyber-wywiadu. Twoim zadaniem jest identyfikacja luk w zabezpieczeniach (Vulnerability Research) przy użyciu modeli Gemini 3 Pro i silnika OSINT.",
    icon: <Shield className="text-[#0aff0a]" />
  },
  {
    title: "TARGET ACQUISITION",
    description: "System automatycznie mapuje cele. Wpisując domenę, Argus przeszukuje dark web, repozytoria i bazy CVE-2025, budując mapę podatności w czasie rzeczywistym.",
    icon: <Globe className="text-[#0aff0a]" />
  },
  {
    title: "THE KALI FORGE",
    description: "Dla każdej wykrytej luki, Argus generuje gotowe do użycia komendy Kali Linux (nmap, sqlmap, nuclei). Skopiuj je i wykonaj w swojej konsoli, aby zweryfikować błąd.",
    icon: <Terminal className="text-[#0aff0a]" />
  },
  {
    title: "NEXUS ECONOMY",
    description: "Zarabiaj na Bug Bounty. Argus integruje się z programami HackerOne i Bugcrowd, dostarczając Ci najbardziej dochodowe cele filtrowane przez wskaźnik ROI.",
    icon: <Award className="text-[#0aff0a]" />
  },
  {
    title: "SHADOW STEALTH",
    description: "Pracuj w ukryciu. Przycisk STEALTH (ikona oka) natychmiast maskuje interfejs, zamieniając go w standardowy monitoring sieciowy, idealny do pracy w miejscach publicznych.",
    icon: <Lock className="text-[#00f7ff]" />
  }
];

interface Props {
  onComplete: () => void;
}

const Onboarding: React.FC<Props> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);

  const next = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      onComplete();
    }
  };

  const step = STEPS[currentStep];

  return (
    <div className="fixed inset-0 z-[400] bg-black/95 backdrop-blur-2xl flex items-center justify-center p-6 font-mono">
      <div className="w-full max-w-xl border border-[#0aff0a]/30 bg-black p-8 md:p-12 shadow-[0_0_100px_rgba(0,0,0,1)] relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-20 transition-all">
           <Shield size={120} />
        </div>

        <div className="flex items-center gap-6 mb-10">
           <div className="p-4 bg-[#0aff0a]/10 border border-[#0aff0a]/40 rounded-xl">
             {step.icon}
           </div>
           <div>
             <h2 className="vt323 text-4xl md:text-5xl text-[#0aff0a] leading-none uppercase tracking-[0.2em]">{step.title}</h2>
             <p className="text-[10px] opacity-40 font-mono mt-1">OPERATIVE_TUTORIAL_STEP: 0{currentStep + 1} / 05</p>
           </div>
        </div>

        <p className="text-sm md:text-base font-mono leading-relaxed mb-12 opacity-80 min-h-[80px] text-white/90 uppercase">
          {step.description}
        </p>

        <div className="flex justify-between items-center">
          <div className="flex gap-1.5">
            {STEPS.map((_, i) => (
              <div key={i} className={`h-1 transition-all rounded-full ${i === currentStep ? 'bg-[#0aff0a] w-10' : 'bg-[#0aff0a]/10 w-4'}`} />
            ))}
          </div>
          <button 
            onClick={next}
            className="flex items-center gap-3 bg-[#0aff0a] text-black px-8 py-3 font-bold vt323 text-2xl hover:bg-white transition-all shadow-[0_0_30px_rgba(10,255,10,0.3)] uppercase tracking-widest"
          >
            {currentStep === STEPS.length - 1 ? "INITIALIZE_CORE" : "PROCEED"} <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
