import { CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ThankYouPage() {
  const navigate = useNavigate();
  
  return (
    <div className="min-h-screen relative flex items-center justify-center overflow-hidden bg-[#050505] p-4 py-12">
      {/* Background Tech Placeholder */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(14,165,233,0.15)_0%,rgba(5,5,5,1)_70%)]" />
      </div>

      <div className="relative z-10 w-full max-w-lg fade-in" style={{ animationDelay: '0.2s', animationFillMode: 'both' }}>
        <div className="glass-panel p-12 md:p-16 rounded-3xl border border-[#0ea5e9]/20 shadow-[0_20px_50px_rgba(0,0,0,0.4)] text-center flex flex-col items-center">
          
          <img src="/SalesCopy-Logo.png" alt="SalesCopy Logo" className="w-32 mb-10 opacity-90 drop-shadow-md" />

          <div className="w-20 h-20 rounded-full bg-[#0ea5e9]/10 flex items-center justify-center mb-8 border border-[#0ea5e9]/30">
            <CheckCircle2 className="w-10 h-10 text-[#0ea5e9]" />
          </div>

          <h1 className="font-serif text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">Application Received.</h1>
          
          <p className="text-neutral-400 font-normal leading-relaxed text-sm md:text-base mb-10">
            Thank you for applying for a strategy session. Our growth specialists are currently reviewing your funnel details and will be in touch within 24 hours.
          </p>
          
          <button 
            onClick={() => navigate('/')}
            className="text-sm font-semibold text-[#0ea5e9] hover:text-[#38bdf8] transition-colors border-b-2 border-transparent hover:border-[#38bdf8] pb-1"
          >
            Return to Presentation
          </button>
        </div>
      </div>
    </div>
  );
}
