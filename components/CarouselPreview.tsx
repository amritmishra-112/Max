import React from 'react';
import { CarouselOutput, Slide } from '../types';
import { Copy, Instagram, ChevronRight, ChevronLeft, Download, Check, Sparkles, Image as ImageIcon, FileText } from 'lucide-react';

interface CarouselPreviewProps {
  data: CarouselOutput | null;
  isLoading: boolean;
}

const CarouselPreview: React.FC<CarouselPreviewProps> = ({ data, isLoading }) => {
  const [activeSlide, setActiveSlide] = React.useState(0);
  const [copiedSlides, setCopiedSlides] = React.useState(false);
  const [showVisuals, setShowVisuals] = React.useState(false);
  const scrollRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    setActiveSlide(0);
    setCopiedSlides(false);
    setShowVisuals(false);
    if (scrollRef.current) scrollRef.current.scrollLeft = 0;
  }, [data]);

  const scrollToSlide = (index: number) => {
    if (!data) return;
    if (index < 0 || index >= data.slides.length) return;
    setActiveSlide(index);
    if (scrollRef.current) {
        // slide width (270) + gap (24)
        const slideStride = 270 + 24; 
        scrollRef.current.scrollTo({ left: index * slideStride, behavior: 'smooth' });
    }
  };

  const handleCopySlides = async () => {
    if (!data) return;
    
    const formattedText = data.slides.map(s => {
        const parts = [
            `Slide ${s.slide_number}`,
            `Headline: ${s.headline}`,
            `Body: ${s.body_text}`
        ];
        if (s.cta) parts.push(`CTA: ${s.cta}`);
        if (s.visual_description) parts.push(`Visual Hint: ${s.visual_description}`);
        return parts.join('\n');
    }).join('\n\n---\n\n');

    try {
        await navigator.clipboard.writeText(formattedText);
        setCopiedSlides(true);
        setTimeout(() => setCopiedSlides(false), 2000);
    } catch (err) {
        console.error('Failed to copy text', err);
    }
  };

  if (isLoading) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-slate-400 space-y-6 animate-pulse">
        <div className="relative">
            <div className="w-20 h-20 border-4 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-indigo-400 opacity-50" />
            </div>
        </div>
        <div className="text-center space-y-2">
            <p className="text-lg font-medium text-white">Synthesizing Content</p>
            <p className="text-sm text-slate-500">Applying viral structures...</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="h-full flex flex-col items-center justify-center text-slate-500/50">
        <div className="w-28 h-28 bg-slate-800/50 rounded-full flex items-center justify-center mb-6 border border-white/5 shadow-2xl">
          <Instagram className="w-12 h-12 opacity-40 text-slate-300" />
        </div>
        <p className="text-xl font-medium text-slate-300">Ready to create</p>
        <p className="text-sm opacity-60 max-w-xs text-center mt-2 leading-relaxed">
            Configure your mood and inputs on the left to generate a professional carousel.
        </p>
      </div>
    );
  }

  const hasVisuals = data.slides.some(s => s.visual_description);

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-6 shrink-0">
        <div className="flex items-center gap-3">
            <h3 className="text-xl font-semibold text-white flex items-center gap-2">
                Preview
                <span className="text-xs font-normal text-slate-500 bg-slate-800 px-2 py-0.5 rounded-full border border-slate-700">
                    {data.slides.length} Slides
                </span>
            </h3>
            {hasVisuals && (
                <div className="flex bg-slate-800 rounded-lg p-0.5 border border-slate-700">
                    <button 
                        onClick={() => setShowVisuals(false)}
                        className={`px-3 py-1 text-xs rounded-md transition-all flex items-center gap-1.5 ${!showVisuals ? 'bg-indigo-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
                    >
                        <FileText className="w-3 h-3" /> Content
                    </button>
                    <button 
                        onClick={() => setShowVisuals(true)}
                        className={`px-3 py-1 text-xs rounded-md transition-all flex items-center gap-1.5 ${showVisuals ? 'bg-emerald-600 text-white shadow' : 'text-slate-400 hover:text-white'}`}
                    >
                        <ImageIcon className="w-3 h-3" /> Visuals
                    </button>
                </div>
            )}
        </div>
        <div className="flex gap-2">
            <button 
                onClick={handleCopySlides}
                className="text-xs bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 py-2 px-4 rounded-lg flex items-center gap-2 transition-all hover:text-white"
            >
                {copiedSlides ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedSlides ? 'Copied' : 'Copy All'}
            </button>
            <button className="text-xs bg-indigo-600 hover:bg-indigo-500 text-white py-2 px-4 rounded-lg flex items-center gap-2 transition-all shadow-lg shadow-indigo-900/20">
                <Download className="w-3.5 h-3.5" /> Export JSON
            </button>
        </div>
      </div>

      {/* Carousel Container */}
      <div className="flex-1 min-h-0 flex flex-col justify-center">
        
        {/* Main Content: Button - Slides - Button */}
        <div className="flex items-center gap-6 w-full">
            
            {/* Left Button */}
            <button 
                onClick={() => scrollToSlide(activeSlide - 1)}
                disabled={activeSlide === 0}
                className="p-4 bg-slate-900/80 backdrop-blur-sm hover:bg-slate-800 text-slate-200 rounded-full transition-all disabled:opacity-0 disabled:pointer-events-none shrink-0 shadow-xl border border-white/10 hover:border-white/20 group"
                aria-label="Previous Slide"
            >
                <ChevronLeft className="w-6 h-6 group-hover:-translate-x-0.5 transition-transform" />
            </button>

            {/* Scrollable Slides Area */}
            <div 
                ref={scrollRef}
                className="flex-1 flex overflow-x-auto gap-6 hide-scrollbar items-center px-4 snap-x snap-mandatory h-full py-6"
            >
              {data.slides.map((slide, idx) => (
                <div 
                    key={idx} 
                    className={`snap-center shrink-0 w-[270px] aspect-[4/5] bg-gradient-to-br border border-white/10 rounded-2xl shadow-2xl flex flex-col p-6 relative overflow-hidden transition-all duration-300 ring-1 ring-white/5 hover:ring-white/10
                        ${showVisuals ? 'from-slate-950 via-slate-900 to-slate-900' : 'from-slate-900 via-slate-900 to-slate-800'}
                    `}
                >
                    {/* Visual Hint Background */}
                    <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-900/40 via-slate-900/0 to-transparent pointer-events-none"></div>
                    <div className="absolute inset-0 opacity-[0.03] bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] pointer-events-none mix-blend-overlay"></div>
                    
                    {/* Slide Number */}
                    <div className="absolute top-4 right-4 text-[10px] font-mono font-bold text-slate-500 bg-black/40 backdrop-blur-sm px-2 py-1 rounded-full border border-white/5">
                        {idx + 1} / {data.slides.length}
                    </div>

                    {/* Content */}
                    <div className="flex-1 flex flex-col justify-center relative z-10">
                        {showVisuals && slide.visual_description ? (
                            <div className="animate-fadeIn">
                                <div className="flex items-center gap-2 mb-3 text-emerald-400 text-xs font-bold uppercase tracking-wider">
                                    <ImageIcon className="w-4 h-4" /> Image Prompt
                                </div>
                                <p className="text-slate-300 text-sm leading-relaxed font-mono bg-black/30 p-3 rounded-lg border border-emerald-500/20">
                                    {slide.visual_description}
                                </p>
                            </div>
                        ) : (
                            <>
                                <h2 className={`
                                    font-bold mb-4 tracking-tight
                                    ${idx === 0 
                                        ? 'text-3xl text-center leading-tight bg-clip-text text-transparent bg-gradient-to-br from-white via-white to-indigo-300 drop-shadow-sm' 
                                        : 'text-xl leading-[1.2] text-white'
                                    }
                                `}>
                                    {slide.headline}
                                </h2>
                                
                                {/* Body Text (Hidden for Slide 1) */}
                                {idx !== 0 && (
                                    <>
                                        <div className="w-8 h-0.5 bg-indigo-500/50 rounded-full mb-4"></div>
                                        <p className="text-slate-300 text-sm leading-relaxed font-light font-sans">
                                            {slide.body_text}
                                        </p>
                                    </>
                                )}
                            </>
                        )}
                    </div>

                    {/* Footer/CTA */}
                    <div className="mt-4 pt-4 border-t border-white/5 flex items-center justify-between text-sm text-slate-400 relative z-10">
                        <span className="flex items-center gap-2 font-medium opacity-60 text-[10px] uppercase tracking-wider">
                            <div className="w-5 h-5 rounded-full bg-slate-800"></div>
                            @username
                        </span>
                        {slide.cta && (
                            <span className="text-pink-400 font-bold uppercase tracking-widest flex items-center gap-1 text-[10px]">
                                {slide.cta} <ChevronRight className="w-3 h-3" />
                            </span>
                        )}
                    </div>
                </div>
              ))}
            </div>

            {/* Right Button */}
            <button 
                onClick={() => scrollToSlide(activeSlide + 1)}
                disabled={activeSlide === data.slides.length - 1}
                className="p-4 bg-slate-900/80 backdrop-blur-sm hover:bg-slate-800 text-slate-200 rounded-full transition-all disabled:opacity-0 disabled:pointer-events-none shrink-0 shadow-xl border border-white/10 hover:border-white/20 group"
                aria-label="Next Slide"
            >
                <ChevronRight className="w-6 h-6 group-hover:translate-x-0.5 transition-transform" />
            </button>
        </div>
        
        {/* Pagination Dots */}
        <div className="flex justify-center gap-3 mt-2 shrink-0">
            {data.slides.map((_, idx) => (
                <button 
                    key={idx}
                    onClick={() => scrollToSlide(idx)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${idx === activeSlide ? 'bg-indigo-500 w-8 shadow-[0_0_10px_rgba(99,102,241,0.5)]' : 'bg-slate-800 w-1.5 hover:bg-slate-700'}`}
                />
            ))}
        </div>
      </div>

      {/* Metadata Section */}
      <div className="mt-6 bg-black/20 backdrop-blur-sm rounded-xl p-5 border border-white/5 shrink-0">
        <div className="flex justify-between items-center mb-3">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                <Instagram className="w-3 h-3" />
                Caption Preview
            </span>
            <button 
                onClick={() => navigator.clipboard.writeText(`${data.caption}\n\n${data.hashtags.join(' ')}`)}
                className="text-indigo-400 hover:text-indigo-300 text-xs flex items-center gap-1.5 font-medium transition-colors bg-indigo-500/10 px-2 py-1 rounded hover:bg-indigo-500/20"
            >
                <Copy className="w-3 h-3" /> Copy
            </button>
        </div>
        <p className="text-sm text-slate-300 whitespace-pre-wrap font-light mb-4 leading-relaxed max-h-32 overflow-y-auto pr-2 custom-scrollbar border-l-2 border-slate-800 pl-3">
            {data.caption}
        </p>
        <div className="flex flex-wrap gap-2">
            {data.hashtags.map(tag => (
                <span key={tag} className="text-[11px] text-blue-300 bg-blue-500/10 border border-blue-500/10 px-2 py-1 rounded-md hover:bg-blue-500/20 transition-colors cursor-default">
                    {tag}
                </span>
            ))}
        </div>
      </div>
    </div>
  );
};

export default CarouselPreview;