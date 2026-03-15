import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Play } from 'lucide-react';

export default function LandingPage() {
  const [timeLeft, setTimeLeft] = useState(60);
  const navigate = useNavigate();

  useEffect(() => {
    if (timeLeft > 0) {
      const timerId = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timerId);
    }
  }, [timeLeft]);

  return (
    <div className="min-h-screen relative flex flex-col items-center justify-center overflow-hidden bg-[#050505] selection:bg-[#0ea5e9]/30">
      {/* Background Tech Placeholder */}
      <div className="absolute inset-0 z-0">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline
          className="w-full h-full object-cover opacity-20 mix-blend-screen"
          poster="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2560&auto=format&fit=crop"
        >
        </video>
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/90 to-[#050505]/60" />
      </div>

      <div className="relative z-10 w-full max-w-5xl px-6 py-20 flex flex-col items-center justify-center text-center">
        
        {/* Branding */}
        <div className="mb-12 fade-in" style={{ animationDelay: '0.2s', animationFillMode: 'both' }}>
          <img 
            src="/SalesCopy-Logo.png" 
            alt="SalesCopy Logo" 
            className="w-32 md:w-48 mx-auto mb-6 drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]" 
          />
        </div>

        {/* Headlines */}
        <h1 className="font-serif text-4xl md:text-5xl lg:text-7xl font-bold mb-6 leading-tight tracking-tight text-white fade-in" style={{ animationDelay: '0.4s', animationFillMode: 'both' }}>
          Convertissez vos mots en <span className="blue-text-gradient">Ventes.</span>
        </h1>
        
        <p className="max-w-2xl text-lg md:text-xl text-neutral-400 font-normal mb-16 leading-relaxed fade-in" style={{ animationDelay: '0.6s', animationFillMode: 'both' }}>
          Découvrez les stratégies à fort taux de conversion utilisées par les meilleures agences de marketing digital. Regardez la présentation ci-dessous pour débloquer votre accès.
        </p>

        {/* Video Player Box representing the 1 minute presentation */}
        <div className="w-full max-w-4xl aspect-video glass-panel rounded-2xl mb-16 relative overflow-hidden group border border-[#0ea5e9]/20 fade-in shadow-2xl" style={{ animationDelay: '0.8s', animationFillMode: 'both' }}>
          <img 
            src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop" 
            alt="Digital Marketing Presentation" 
            className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-40 group-hover:scale-105 transition-all duration-1000 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-[#050505]/80 to-transparent"></div>
          
          <div className="absolute inset-0 flex items-center justify-center">
            <button className="w-20 h-20 md:w-24 md:h-24 rounded-full glass-panel flex items-center justify-center border border-[#0ea5e9]/40 group-hover:border-[#0ea5e9] transition-all duration-500 ease-in-out group-hover:scale-110 shadow-[0_0_30px_rgba(14,165,233,0.2)]">
              <Play className="w-8 h-8 md:w-10 md:h-10 text-[#0ea5e9] ml-2" />
            </button>
          </div>
          
          {/* Fake timeline to show it's playing */}
          <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-white/5">
            <div className="h-full bg-gradient-to-r from-[#0284c7] to-[#38bdf8]" style={{ width: `${((60 - timeLeft) / 60) * 100}%`, transition: 'width 1s linear' }}></div>
          </div>
        </div>

        {/* CTA Area */}
        <div className="h-24 flex items-center justify-center w-full fade-in" style={{ animationDelay: '1s', animationFillMode: 'both' }}>
          {timeLeft > 0 ? (
            <div className="flex flex-col items-center opacity-60">
              <p className="text-xs tracking-widest uppercase mb-3 text-neutral-400 font-semibold">L'accès s'ouvre dans</p>
              <div className="font-mono text-3xl font-bold tracking-wider text-white">
                00:{timeLeft.toString().padStart(2, '0')}
              </div>
            </div>
          ) : (
            <button 
              onClick={() => navigate('/form')}
              className="blue-button font-serif font-bold text-lg py-5 px-14 rounded-full tracking-wide fade-in flex items-center gap-3 uppercase"
            >
              Rejoindre le Programme
            </button>
          )}
        </div>

      </div>
    </div>
  );
}
