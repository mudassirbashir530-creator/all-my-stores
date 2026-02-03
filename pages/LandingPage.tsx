
import React from 'react';
import { Store, ArrowRight, CheckCircle2 } from 'lucide-react';
import { DARAZ_CONFIG } from '../constants';

interface LandingPageProps {
  onSkip: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onSkip }) => {
  const handleConnect = () => {
    window.location.href = DARAZ_CONFIG.OAUTH_URL;
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center p-6 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-200 rounded-full mix-blend-multiply filter blur-[120px] opacity-30 animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-orange-200 rounded-full mix-blend-multiply filter blur-[120px] opacity-30 animate-pulse"></div>

      <div className="max-w-4xl w-full grid md:grid-cols-2 gap-12 items-center relative z-10">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/50 backdrop-blur-md rounded-full border border-white/50 shadow-sm">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-ping"></span>
            <span className="text-sm font-semibold text-slate-600 tracking-tight">V3.0 Now Live</span>
          </div>

          <div className="space-y-4">
            <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 leading-[1.1] tracking-tight">
              Manage <span className="text-orange-600">All Your Stores</span> in One Place.
            </h1>
            <p className="text-lg text-slate-600 font-medium leading-relaxed max-w-md">
              The ultimate AI-powered dashboard for Daraz sellers. Boost sales, automate reviews, and scale faster.
            </p>
          </div>

          <div className="space-y-3">
            {[
              "Direct Daraz Open Platform Integration",
              "AI Product Description Generator",
              "Automated Customer Review Replies",
              "Real-time Inventory Analytics"
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                <CheckCircle2 className="text-indigo-600" size={20} />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="glass p-8 md:p-12 rounded-[2.5rem] shadow-2xl border border-white/60">
          <div className="flex flex-col items-center text-center space-y-8">
            <div className="w-20 h-20 bg-gradient-to-tr from-orange-500 to-orange-400 rounded-3xl flex items-center justify-center shadow-xl shadow-orange-200">
              <Store className="text-white" size={40} />
            </div>
            
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-slate-900">Get Started</h2>
              <p className="text-slate-500 font-medium">Connect your Daraz account to sync your store data.</p>
            </div>

            <div className="w-full space-y-4">
              <button
                onClick={handleConnect}
                className="w-full bg-[#F68B1E] hover:bg-[#e07b1a] text-white py-4 px-6 rounded-2xl font-bold text-lg shadow-xl shadow-orange-100 flex items-center justify-center gap-2 transition-all transform hover:-translate-y-1 active:translate-y-0"
              >
                Connect Daraz Store
                <ArrowRight size={20} />
              </button>
              
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-slate-200"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-transparent text-slate-400 font-medium uppercase tracking-widest">or</span>
                </div>
              </div>

              <button
                onClick={onSkip}
                className="w-full bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-50 py-4 px-6 rounded-2xl font-bold text-lg border border-slate-200 transition-all"
              >
                Skip to Demo Mode
              </button>
            </div>

            <p className="text-xs text-slate-400 leading-normal">
              By connecting, you agree to our Terms of Service and Privacy Policy. Daraz Open Platform APIs are used for data sync.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
