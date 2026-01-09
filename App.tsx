import React, { useState } from 'react';
import SettingsPanel from './components/SettingsPanel';
import InputArea from './components/InputArea';
import CarouselPreview from './components/CarouselPreview';
import { generateCarouselContent } from './services/geminiService';
import { CarouselOutput, CarouselSettings, InputSourceType, Mood } from './types';
import { Sparkles, Instagram, AlertCircle, Zap } from 'lucide-react';

const DEFAULT_SETTINGS: CarouselSettings = {
  slideCount: 5,
  mood: Mood.Educational,
  intensity: 3,
  autoSubject: true,
  manualSubject: '',
  includeCta: true,
  ctaText: '',
  generateImagePrompts: false,
};

export default function App() {
  const [sourceType, setSourceType] = useState<InputSourceType>(InputSourceType.Text);
  const [content, setContent] = useState('');
  const [settings, setSettings] = useState<CarouselSettings>(DEFAULT_SETTINGS);
  
  const [result, setResult] = useState<CarouselOutput | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!content.trim()) {
      setError("Please add some content or a URL first.");
      return;
    }

    setError(null);
    setLoading(true);
    setResult(null);

    try {
      const output = await generateCarouselContent({
        sourceType,
        content,
        settings
      });
      setResult(output);
    } catch (err: any) {
      setError(err.message || "Failed to generate carousel. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 selection:bg-indigo-500/30 relative overflow-hidden font-sans">
      
      {/* Background Ambient Effects */}
      <div className="fixed top-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none mix-blend-screen animate-pulse duration-[10000ms]"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[100px] pointer-events-none mix-blend-screen"></div>
      <div className="fixed top-[20%] right-[10%] w-[300px] h-[300px] bg-pink-600/10 rounded-full blur-[80px] pointer-events-none mix-blend-screen"></div>

      {/* Header */}
      <header className="border-b border-white/5 bg-slate-900/40 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-[1400px] mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-tr from-indigo-500 to-purple-500 p-2 rounded-lg shadow-lg shadow-indigo-500/20">
                <Instagram className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-slate-400 tracking-tight">
              CarouselAI
            </h1>
          </div>
          <div className="flex items-center gap-4">
             <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/5 text-xs text-slate-400">
                <Zap className="w-3 h-3 text-amber-400" />
                <span>Pro Mode Active</span>
             </div>
            <a href="https://ai.google.dev" target="_blank" rel="noreferrer" className="text-xs font-medium text-slate-500 hover:text-slate-300 transition-colors">
              Powered by Gemini 2.0
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-[1400px] mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:h-[calc(100vh-64px)] h-auto relative z-10">
        
        {/* Left Column: Controls (Scrollable) */}
        <div className="lg:col-span-4 flex flex-col gap-6 lg:overflow-y-auto lg:pb-10 lg:pr-2 custom-scrollbar">
          
          <div className="flex-none space-y-6">
            <InputArea 
                sourceType={sourceType}
                setSourceType={setSourceType}
                content={content}
                setContent={setContent}
            />
            
             <SettingsPanel settings={settings} onChange={setSettings} />
          </div>

          {error && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-xl flex items-start gap-3 backdrop-blur-md animate-fadeIn shrink-0">
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <p className="text-sm font-medium">{error}</p>
            </div>
          )}

          <button
            onClick={handleGenerate}
            disabled={loading || !content.trim()}
            className="group relative w-full py-4 rounded-xl font-bold text-white shadow-xl shadow-indigo-500/20 overflow-hidden disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-[1.02] active:scale-[0.98] shrink-0 mb-8 lg:mb-0"
          >
             <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 bg-[length:200%_auto] animate-gradient"></div>
             <div className="absolute inset-0 bg-white/0 group-hover:bg-white/10 transition-colors"></div>
             <div className="relative flex items-center justify-center gap-2">
                {loading ? (
                <span className="flex items-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"/>
                    Crafting Narrative...
                </span>
                ) : (
                <>
                    <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                    Generate Carousel
                </>
                )}
             </div>
          </button>
        </div>

        {/* Right Column: Preview (Sticky/Fixed height) */}
        <div className="lg:col-span-8 bg-slate-900/40 backdrop-blur-2xl border border-white/5 rounded-2xl p-8 lg:h-full h-[600px] overflow-hidden shadow-2xl relative">
             {/* Subtle internal grid */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5 pointer-events-none mix-blend-overlay"></div>
            <div className="relative z-10 h-full">
                <CarouselPreview data={result} isLoading={loading} />
            </div>
        </div>

      </main>
      
      <style>{`
        @keyframes gradient {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient {
          animation: gradient 3s ease infinite;
        }
      `}</style>
    </div>
  );
}