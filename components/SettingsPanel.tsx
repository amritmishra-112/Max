import React from 'react';
import { CarouselSettings, Mood } from '../types';
import { Sliders, Zap, MessageCircle, Hash, Megaphone, Flame, BookOpen, Heart, Lightbulb, Image as ImageIcon } from 'lucide-react';

interface SettingsPanelProps {
  settings: CarouselSettings;
  onChange: (settings: CarouselSettings) => void;
}

const SettingsPanel: React.FC<SettingsPanelProps> = ({ settings, onChange }) => {
  
  const handleMoodChange = (mood: Mood) => {
    onChange({ ...settings, mood });
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>, field: keyof CarouselSettings) => {
    onChange({ ...settings, [field]: parseInt(e.target.value) });
  };

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement>, field: keyof CarouselSettings) => {
    onChange({ ...settings, [field]: e.target.value });
  };

  const moodConfig = {
    [Mood.Rant]: { icon: Flame, color: 'text-red-400', bg: 'bg-red-500/10', border: 'border-red-500/20', activeBorder: 'border-red-500' },
    [Mood.Emotional]: { icon: Heart, color: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/20', activeBorder: 'border-purple-500' },
    [Mood.Educational]: { icon: BookOpen, color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/20', activeBorder: 'border-blue-500' },
    [Mood.EyeOpening]: { icon: Lightbulb, color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/20', activeBorder: 'border-amber-500' },
  };

  return (
    <div className="bg-slate-900/40 backdrop-blur-md rounded-2xl p-6 border border-white/5 shadow-sm h-full">
      <h3 className="text-lg font-semibold mb-5 flex items-center gap-2 text-white/90">
        <div className="p-1.5 bg-indigo-500/10 rounded-md">
             <Sliders className="w-4 h-4 text-indigo-400" />
        </div>
        Configuration
      </h3>

      <div className="space-y-8">
        {/* Mood Selection - Grid Layout */}
        <div>
          <label className="block text-xs font-bold text-slate-500 mb-3 uppercase tracking-widest">Tone of Voice</label>
          <div className="grid grid-cols-2 gap-3">
            {Object.values(Mood).map((m) => {
              const config = moodConfig[m];
              const Icon = config.icon;
              const isActive = settings.mood === m;
              return (
                <button
                  key={m}
                  onClick={() => handleMoodChange(m)}
                  className={`relative p-3 rounded-xl border text-left transition-all duration-200 group
                    ${isActive 
                      ? `${config.bg} ${config.activeBorder} shadow-lg ring-1 ring-inset ring-white/10` 
                      : 'bg-slate-950/50 border-white/5 text-slate-400 hover:border-white/10 hover:bg-white/5'
                    }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Icon className={`w-4 h-4 ${isActive ? config.color : 'text-slate-500 group-hover:text-slate-300'}`} />
                    <span className={`text-xs font-semibold uppercase tracking-wide ${isActive ? 'text-white' : ''}`}>{m}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Sliders */}
        <div className="space-y-6">
          {/* Slide Count */}
          <div className="bg-slate-950/30 p-4 rounded-xl border border-white/5">
            <div className="flex justify-between mb-3">
              <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                <Hash className="w-4 h-4 text-slate-500" /> Length
              </label>
              <span className="text-xs font-mono bg-slate-800 text-indigo-300 px-2 py-0.5 rounded border border-slate-700">
                {settings.slideCount} Slides
              </span>
            </div>
            <input
              type="range"
              min="3"
              max="10"
              value={settings.slideCount}
              onChange={(e) => handleSliderChange(e, 'slideCount')}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500 hover:accent-indigo-400"
            />
            <div className="flex justify-between text-[10px] text-slate-600 mt-2 font-medium uppercase tracking-wider">
                <span>Short</span>
                <span>Long</span>
            </div>
            
            {/* CTA Toggle nested */}
            <div className="mt-5 pt-4 border-t border-white/5">
              <div className="flex items-center justify-between cursor-pointer" onClick={() => onChange({ ...settings, includeCta: !settings.includeCta })}>
                <label className="text-sm font-medium text-slate-300 flex items-center gap-2 cursor-pointer">
                  <Megaphone className={`w-4 h-4 ${settings.includeCta ? 'text-pink-400' : 'text-slate-600'}`} /> 
                  CTA Slide
                </label>
                <div className={`w-11 h-6 flex items-center rounded-full p-1 transition-all duration-300 ${settings.includeCta ? 'bg-indigo-500' : 'bg-slate-800'}`}>
                  <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-300 ${settings.includeCta ? 'translate-x-5' : 'translate-x-0'}`} />
                </div>
              </div>
              
              {settings.includeCta && (
                <div className="mt-3 animate-fadeIn">
                   <input
                    type="text"
                    value={settings.ctaText || ''}
                    onChange={(e) => handleTextChange(e, 'ctaText')}
                    placeholder="E.g., Save this for later 📌"
                    className="w-full bg-slate-900/80 border border-slate-700/50 rounded-lg p-2.5 text-xs text-white focus:ring-1 focus:ring-pink-500/50 focus:border-pink-500/50 outline-none transition-all placeholder:text-slate-600"
                   />
                </div>
              )}
            </div>
          </div>

          {/* Visuals & Intensity Group */}
          <div className="grid grid-cols-1 gap-4">
             {/* Image Generation Toggle */}
             <div className="bg-slate-950/30 p-4 rounded-xl border border-white/5">
                <div className="flex items-center justify-between cursor-pointer" onClick={() => onChange({ ...settings, generateImagePrompts: !settings.generateImagePrompts })}>
                    <div className="flex flex-col">
                        <label className="text-sm font-medium text-slate-300 flex items-center gap-2 cursor-pointer">
                            <ImageIcon className={`w-4 h-4 ${settings.generateImagePrompts ? 'text-emerald-400' : 'text-slate-600'}`} /> 
                            Image Prompts
                        </label>
                        <span className="text-[10px] text-slate-500 mt-1">Generate AI art prompts for each slide</span>
                    </div>
                    <div className={`w-11 h-6 flex items-center rounded-full p-1 transition-all duration-300 shrink-0 ${settings.generateImagePrompts ? 'bg-emerald-500' : 'bg-slate-800'}`}>
                        <div className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform duration-300 ${settings.generateImagePrompts ? 'translate-x-5' : 'translate-x-0'}`} />
                    </div>
                </div>
             </div>

             {/* Intensity Slider */}
             <div className="bg-slate-950/30 p-4 rounded-xl border border-white/5">
                <div className="flex justify-between mb-3">
                <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                    <Zap className="w-4 h-4 text-slate-500" /> Intensity
                </label>
                <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map(i => (
                        <div key={i} className={`w-1.5 h-3 rounded-full ${i <= settings.intensity ? 'bg-indigo-500' : 'bg-slate-800'}`} />
                    ))}
                </div>
                </div>
                <input
                type="range"
                min="1"
                max="5"
                value={settings.intensity}
                onChange={(e) => handleSliderChange(e, 'intensity')}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500 hover:accent-indigo-400"
                />
             </div>
          </div>
        </div>

        {/* Subject Override */}
        <div className="bg-slate-950/30 p-4 rounded-xl border border-white/5">
           <div className="flex items-center justify-between mb-3">
             <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-slate-500" /> Subject Focus
              </label>
             <button 
                onClick={() => onChange({ ...settings, autoSubject: !settings.autoSubject })}
                className={`text-[10px] uppercase font-bold px-2 py-1 rounded-md transition-all border ${settings.autoSubject ? 'bg-indigo-500/10 text-indigo-300 border-indigo-500/20' : 'bg-slate-800 text-slate-400 border-transparent hover:border-slate-600'}`}
             >
               {settings.autoSubject ? 'Auto' : 'Manual'}
             </button>
           </div>
           
           {!settings.autoSubject ? (
             <input
                type="text"
                value={settings.manualSubject}
                onChange={(e) => handleTextChange(e, 'manualSubject')}
                placeholder="Topic focus..."
                className="w-full bg-slate-900/80 border border-slate-700/50 rounded-lg p-2.5 text-sm text-white focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 outline-none transition-all placeholder:text-slate-600"
             />
           ) : (
             <div className="h-10 flex items-center justify-center border border-dashed border-slate-800 rounded-lg bg-slate-900/50 text-xs text-slate-500 italic">
               Subject will be detected from content
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default SettingsPanel;