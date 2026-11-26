import React from 'react';
import { SAMPLE_PRESETS } from '../data/mcaConstants';
import { generate500SampleLines } from '../data/bulkGenerator';
import { 
  Play, 
  Trash2, 
  ClipboardPaste, 
  Zap
} from 'lucide-react';

interface InputSectionProps {
  inputText: string;
  setInputText: (text: string) => void;
  onAnalyze: () => void;
  lineCount: number;
}

export const InputSection: React.FC<InputSectionProps> = ({
  inputText,
  setInputText,
  onAnalyze,
  lineCount,
}) => {
  const handleLoadPreset = (key: 'mix' | 'edgeCases' | 'errors') => {
    setInputText(SAMPLE_PRESETS[key].data);
  };

  const handleLoad500Bulk = () => {
    const data500 = generate500SampleLines();
    setInputText(data500);
  };

  const handleClear = () => {
    setInputText('');
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setInputText(text);
      }
    } catch (e) {
      // In case clipboard permissions are blocked in sandbox
      console.warn('Clipboard read failed:', e);
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-4 sm:p-6 mb-8 transition-all">
      {/* Top Bar / Presets */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 mb-4">
        <div>
          <h2 className="text-base sm:text-lg font-bold text-slate-900 flex items-center space-x-2">
            <span>Input CINs & LLPINs</span>
            <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
              One per line
            </span>
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Paste corporate identity numbers or LLPs. Formats are automatically recognized and decomposed.
          </p>
        </div>

        {/* Quick Sample Presets */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <span className="text-xs font-semibold text-slate-500 mr-1 hidden sm:inline">
            Sample Presets:
          </span>
          <button
            type="button"
            onClick={() => handleLoadPreset('mix')}
            className="text-xs font-medium px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200/80 text-slate-700 transition border border-slate-200/60 flex items-center space-x-1"
          >
            <span>⭐ Blue-Chip Mix</span>
          </button>
          <button
            type="button"
            onClick={() => handleLoadPreset('edgeCases')}
            className="text-xs font-medium px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200/80 text-slate-700 transition border border-slate-200/60 flex items-center space-x-1"
          >
            <span>🏢 Entity Types</span>
          </button>
          <button
            type="button"
            onClick={() => handleLoadPreset('errors')}
            className="text-xs font-medium px-2.5 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100/80 text-amber-800 transition border border-amber-200/60 flex items-center space-x-1"
          >
            <span>⚠️ Error Edge Cases</span>
          </button>
          <button
            type="button"
            onClick={handleLoad500Bulk}
            className="text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-brand-50 hover:bg-brand-100 text-brand-700 transition border border-brand-200/60 flex items-center space-x-1"
            title="Load 500-line realistic stress test"
          >
            <Zap className="w-3.5 h-3.5 text-brand-600" />
            <span>500 Bulk Test</span>
          </button>
        </div>
      </div>

      {/* Editor Container */}
      <div className="relative rounded-xl border border-slate-300 focus-within:border-brand-500 focus-within:ring-2 focus-within:ring-brand-500/20 transition-all bg-slate-50/50">
        <textarea
          rows={6}
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder={`Paste CINs and LLPINs here, e.g.:\nL17110MH1973PLC019786\nL72200MH1995PLC085699\nAAA-1234\nU72900KA2021PTC145678\nU85300DL2018NPL334455`}
          className="w-full p-4 font-mono text-xs sm:text-sm text-slate-900 bg-transparent placeholder:text-slate-400 focus:outline-none resize-y min-h-[140px]"
          spellCheck={false}
        />

        {/* Floating Line Counter & Clear */}
        <div className="absolute right-3 bottom-3 flex items-center space-x-2">
          {inputText && (
            <button
              type="button"
              onClick={handleClear}
              className="p-1.5 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition"
              title="Clear input"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
          <span className="text-[11px] font-mono px-2 py-1 rounded bg-slate-200/80 text-slate-700 font-medium select-none shadow-sm">
            {lineCount} {lineCount === 1 ? 'line' : 'lines'}
          </span>
        </div>
      </div>

      {/* Action Footer */}
      <div className="mt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-2">
        <div className="flex items-center space-x-2 text-xs text-slate-500">
          <ClipboardPaste className="w-4 h-4 text-slate-400" />
          <span>Need quick test? Click any preset above or paste from Excel / CSV.</span>
        </div>

        <div className="flex items-center space-x-2.5">
          <button
            type="button"
            onClick={handlePaste}
            className="hidden sm:inline-flex items-center justify-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 transition border border-slate-200"
          >
            <ClipboardPaste className="w-3.5 h-3.5" />
            <span>Paste from Clipboard</span>
          </button>

          <button
            type="button"
            onClick={onAnalyze}
            className="flex-1 sm:flex-initial inline-flex items-center justify-center space-x-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-brand-600 to-blue-600 hover:from-brand-700 hover:to-blue-700 shadow-md shadow-brand-500/20 transition transform active:scale-[0.98]"
          >
            <Play className="w-4 h-4 fill-white" />
            <span>Verify & Deconstruct</span>
          </button>
        </div>
      </div>
    </div>
  );
};
