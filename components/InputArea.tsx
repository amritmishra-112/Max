import React, { useRef } from 'react';
import { InputSourceType } from '../types';
import { Link, FileText, UploadCloud, AlignLeft, Globe, FileCode } from 'lucide-react';

interface InputAreaProps {
  sourceType: InputSourceType;
  setSourceType: (type: InputSourceType) => void;
  content: string;
  setContent: (content: string) => void;
}

const InputArea: React.FC<InputAreaProps> = ({ sourceType, setSourceType, content, setContent }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const text = await file.text();
      setContent(text);
    }
  };

  const tabs = [
    { id: InputSourceType.Text, label: 'Text', icon: FileText, desc: 'Paste script' },
    { id: InputSourceType.Url, label: 'Website', icon: Globe, desc: 'Article URL' },
    { id: InputSourceType.File, label: 'File', icon: FileCode, desc: '.txt, .md, .srt' },
  ];

  return (
    <div className="bg-slate-900/40 backdrop-blur-md rounded-2xl p-6 border border-white/5 shadow-sm flex flex-col">
      <h3 className="text-lg font-semibold mb-5 flex items-center gap-2 text-white/90">
        <div className="p-1.5 bg-pink-500/10 rounded-md">
            <AlignLeft className="w-4 h-4 text-pink-400" />
        </div>
        Source Material
      </h3>

      {/* Advanced Tabs */}
      <div className="grid grid-cols-3 gap-2 bg-slate-950/50 p-1.5 rounded-xl mb-6 border border-white/5">
        {tabs.map((tab) => {
            const isActive = sourceType === tab.id;
            return (
                <button
                    key={tab.id}
                    onClick={() => {
                    setSourceType(tab.id);
                    setContent('');
                    }}
                    className={`relative flex flex-col items-center justify-center gap-1.5 py-3 rounded-lg transition-all duration-300 overflow-hidden group
                    ${isActive 
                        ? 'bg-slate-800 text-white shadow-lg shadow-black/20 ring-1 ring-white/10' 
                        : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'
                    }`}
                >
                    <tab.icon className={`w-5 h-5 transition-colors ${isActive ? 'text-indigo-400' : 'group-hover:text-slate-300'}`} />
                    <span className="text-xs font-medium">{tab.label}</span>
                </button>
            )
        })}
      </div>

      {/* Input Fields */}
      <div className="flex-1 flex flex-col min-h-[100px]">
        {sourceType === InputSourceType.Text && (
          <textarea
            className="w-full flex-1 bg-slate-950/50 border border-white/5 rounded-xl p-4 text-sm text-slate-200 placeholder:text-slate-600 resize-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 outline-none transition-all custom-scrollbar"
            placeholder="Paste your content strategy, rough notes, or full article here..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
        )}

        {sourceType === InputSourceType.Url && (
          <div className="flex flex-col gap-4">
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Link className="w-4 h-4 text-slate-500 group-focus-within:text-indigo-400 transition-colors" />
              </div>
              <input
                type="url"
                className="w-full bg-slate-950/50 border border-white/5 rounded-xl pl-10 pr-4 py-4 text-sm text-white placeholder:text-slate-600 focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 outline-none transition-all"
                placeholder="https://example.com/blog/article"
                value={content}
                onChange={(e) => setContent(e.target.value)}
              />
            </div>
            <div className="p-4 bg-indigo-900/10 rounded-xl border border-indigo-500/10 text-slate-400 text-xs leading-relaxed">
              <p className="mb-2 font-semibold text-indigo-300 flex items-center gap-2">
                 <Globe className="w-3 h-3" /> Pro Tip
              </p>
              Gemini will analyze the page structure to extract key headings and insights automatically. Works best with public articles.
            </div>
          </div>
        )}

        {sourceType === InputSourceType.File && (
          <div className="flex-1 border-2 border-dashed border-slate-700/50 rounded-xl flex flex-col items-center justify-center p-4 bg-slate-950/30 hover:bg-slate-900/50 hover:border-indigo-500/30 transition-all cursor-pointer group"
               onClick={() => fileInputRef.current?.click()}>
            <input
              type="file"
              ref={fileInputRef}
              className="hidden"
              accept=".txt,.md,.srt"
              onChange={handleFileUpload}
            />
            <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform shadow-lg">
                <UploadCloud className="w-5 h-5 text-indigo-400" />
            </div>
            <p className="text-slate-300 font-medium mb-0.5 text-sm">Drop file or click</p>
            <p className="text-slate-600 text-[10px] mb-2">.txt, .md, .srt</p>
            
            {content && (
              <div className="mt-2 px-3 py-1.5 bg-emerald-500/10 rounded-full text-[10px] font-medium text-emerald-400 border border-emerald-500/20 max-w-full truncate flex items-center gap-2">
                <FileCode className="w-3 h-3" />
                File loaded
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default InputArea;