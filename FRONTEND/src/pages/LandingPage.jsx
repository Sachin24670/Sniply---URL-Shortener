import React from 'react';
import { Zap, Globe, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

const FEATURES = [
  { icon: Zap, label: 'Lightning Fast:', desc: 'Links ready in milliseconds' },
  { icon: Shield, label: 'Secure & Private:', desc: 'Your data stays yours' },
  { icon: Globe, label: 'Works Globally:', desc: 'Share across any platform' },
];

const LandingPage = () => {
  return (
    <div className="min-h-screen font-sans overflow-x-hidden bg-white relative">
      {/* Soft blurred background blobs matching the aesthetic */}
      <div style={{
        position: 'absolute', top: '-10%', left: '-10%', width: '50vw', height: '50vw',
        borderRadius: '50%', background: 'radial-gradient(circle, rgba(230,225,255,0.8) 0%, rgba(255,255,255,0) 70%)',
        pointerEvents: 'none', zIndex: 0
      }} />
      <div style={{
        position: 'absolute', top: '10%', right: '-10%', width: '40vw', height: '40vw',
        borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,235,225,0.7) 0%, rgba(255,255,255,0) 70%)',
        pointerEvents: 'none', zIndex: 0
      }} />

      {/* Hero Section */}
      <main className="relative z-10 flex flex-col items-center justify-center px-4 pt-32 pb-24 text-center">
        
        {/* Heading */}
        <h1 className="text-5xl md:text-[64px] font-extrabold tracking-tight mb-6 max-w-4xl leading-[1.1]">
          <span style={{ color: '#2b1b54' }}>Make your links </span>
          <span style={{
            background: 'linear-gradient(90deg, #ea580c 0%, #d946ef 50%, #8b5cf6 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text'
          }}>
            unforgettable
          </span>
        </h1>

        <p className="text-[17px] md:text-[19px] max-w-[700px] mx-auto mb-10 leading-relaxed text-[#475569]">
          Turn long, messy URLs into clean, powerful short links. 
          Manage and track all your links in one unified dashboard. Join thousands of users shortening smarter.
        </p>

        <Link to="/auth" className="flex items-center justify-center px-10 py-4 rounded-xl font-bold text-lg text-white transition-all shadow-[0_10px_25px_-5px_rgba(76,53,179,0.4)] hover:shadow-[0_15px_35px_-5px_rgba(76,53,179,0.5)]"
          style={{ background: '#3b2184' }}
          onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-2px)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
          Start Shortening Now
        </Link>

        {/* Feature Section */}
        <div className="mt-32 w-full max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-extrabold text-[#1e1b4b] mb-12 text-center">
            Why Choose Us
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {FEATURES.map(({ icon: Icon, label, desc }) => (
              <div key={label}
                className="flex flex-col items-center gap-4 px-6 py-10 bg-white rounded-[24px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] relative overflow-hidden transition-transform hover:-translate-y-1"
                style={{ border: '1px solid #f1f5f9' }}
              >
                {/* Purple Top Border */}
                <div className="absolute top-0 left-0 right-0 h-3" style={{ background: '#3b2184' }}></div>
                
                <Icon className="w-8 h-8 mt-4" style={{ color: '#3b2184' }} strokeWidth={1.5} />
                
                <div className="text-center mt-2">
                  <p className="text-lg font-bold text-[#1e1b4b]">{label}</p>
                  <p className="text-base text-slate-500 mt-1">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 text-center pb-8 pt-20">
        <p className="text-sm font-medium text-slate-400">
          © {new Date().getFullYear()} sniply · Built with care
        </p>
      </footer>
    </div>
  );
};

export default LandingPage;