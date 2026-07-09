import React, { useState } from 'react';
import axios from 'axios';
import { Link2, Copy, CheckCircle2, ArrowRight } from 'lucide-react';
import { toast } from 'sonner';

export const HomePage = () => {
  const [url, setUrl] = useState('');
  const [shortUrl, setShortUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!url) {
      toast.error('Please enter a URL');
      return;
    }

    try {
      new URL(url);
    } catch {
      toast.error('Please enter a valid URL');
      return;
    }

    setIsLoading(true);
    setShortUrl('');
    setCopied(false);

    try {
      const response = await axios.post(`${import.meta.env.VITE_SERVER_URL}/api/create`, { url }, { withCredentials: true });
      setShortUrl(response.data);
      toast.success('URL shortened successfully!');
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || error.response?.data || 'Failed to shorten URL. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (shortUrl) {
      navigator.clipboard.writeText(shortUrl);
      setCopied(true);
      toast.success('Copied to clipboard!');
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="min-h-[85vh] font-sans overflow-x-hidden flex flex-col items-center justify-center p-4 relative" style={{ background: '#fafbfc' }}>
      
      {/* Soft Blurred Background matching the mockup */}
      <div style={{
        position: 'absolute', top: '10%', left: '-5%', width: '45vw', height: '45vw',
        borderRadius: '50%', background: 'radial-gradient(circle, rgba(167,139,250,0.3) 0%, rgba(255,255,255,0) 70%)',
        pointerEvents: 'none', zIndex: 0
      }} />
      <div style={{
        position: 'absolute', top: '-10%', right: '10%', width: '50vw', height: '50vw',
        borderRadius: '50%', background: 'radial-gradient(circle, rgba(253,186,116,0.25) 0%, rgba(255,255,255,0) 70%)',
        pointerEvents: 'none', zIndex: 0
      }} />
      <div style={{
        position: 'absolute', bottom: '10%', right: '-10%', width: '40vw', height: '40vw',
        borderRadius: '50%', background: 'radial-gradient(circle, rgba(96,165,250,0.25) 0%, rgba(255,255,255,0) 70%)',
        pointerEvents: 'none', zIndex: 0
      }} />

      <main className="relative z-10 w-full max-w-3xl text-center">
        
        {/* Main Card */}
        <div className="bg-white rounded-[28px] p-8 md:p-14 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)]">
          
          <h1 className="text-4xl md:text-[44px] font-bold tracking-tight mb-4">
            <span style={{ color: '#111827' }}>Create your </span>
            <span style={{ color: '#9d4edd' }}>
              short link
            </span>
          </h1>
          
          <p className="text-[17px] mb-10" style={{ color: '#4b5563' }}>
            Paste your long URL below to instantly generate a tracking-enabled short link.
          </p>

          <form onSubmit={handleSubmit} className="relative">
            <div className="flex flex-col sm:flex-row items-center gap-4">
              {/* Input */}
              <div className="relative flex-1 w-full">
                <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none" style={{ color: '#9ca3af' }}>
                  <Link2 className="h-5 w-5" />
                </div>
                <input
                  id="url-input"
                  type="url"
                  placeholder="https://your-very-long-url.com/..."
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 md:py-[18px] text-base rounded-full transition-all"
                  style={{
                    background: '#ffffff',
                    border: '1.5px solid #e5e7eb',
                    color: '#1f2937',
                    outline: 'none',
                  }}
                  onFocus={e => {
                    e.target.style.border = '1.5px solid #9d4edd';
                    e.target.style.boxShadow = '0 0 0 4px rgba(157,78,221,0.1)';
                  }}
                  onBlur={e => {
                    e.target.style.border = '1.5px solid #e5e7eb';
                    e.target.style.boxShadow = 'none';
                  }}
                  required
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="flex items-center justify-center gap-2 px-8 py-4 md:py-[18px] rounded-full font-bold text-base text-white transition-all whitespace-nowrap w-full sm:w-auto disabled:opacity-60 disabled:cursor-not-allowed shadow-[0_10px_25px_-5px_rgba(157,78,221,0.5)] hover:shadow-[0_15px_35px_-5px_rgba(157,78,221,0.6)]"
                style={{
                  background: 'linear-gradient(135deg, #8b5cf6 0%, #d946ef 100%)',
                }}
                onMouseEnter={e => !isLoading && (e.currentTarget.style.transform = 'translateY(-1px)')}
                onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 rounded-full animate-spin" style={{ borderColor: 'rgba(255,255,255,0.3)', borderTopColor: 'white' }} />
                ) : (
                  <>
                    <span>Shorten</span>
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Subtext */}
          <p className="mt-6 text-[15px] text-left ml-2" style={{ color: '#6b7280' }}>
            Short links are automatically tracking-enabled for click analytics.
          </p>

          {/* Result */}
          <div className={`overflow-hidden transition-all duration-500 ease-in-out ${shortUrl ? 'max-h-28 opacity-100 mt-8' : 'max-h-0 opacity-0 mt-0'}`}>
            <div className="flex items-center justify-between gap-3 px-5 py-4 rounded-2xl"
              style={{ background: '#f5f3ff', border: '1px solid #ede9fe' }}>
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: '#22c55e', boxShadow: '0 0 8px rgba(34,197,94,0.5)' }} />
                <span className="truncate font-semibold text-[17px]" style={{ color: '#6d28d9' }}>{shortUrl}</span>
              </div>
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl font-bold text-sm flex-shrink-0 transition-all shadow-sm"
                style={copied
                  ? { background: '#dcfce7', color: '#15803d', border: '1px solid #bbf7d0' }
                  : { background: 'white', color: '#6d28d9', border: '1px solid #ede9fe' }
                }
              >
                {copied
                  ? <><CheckCircle2 className="w-4 h-4" /><span>Copied!</span></>
                  : <><Copy className="w-4 h-4" /><span>Copy</span></>
                }
              </button>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
};
