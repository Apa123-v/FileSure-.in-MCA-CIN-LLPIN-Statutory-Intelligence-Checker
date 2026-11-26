import React from 'react';
import { ShieldCheck, BookOpen } from 'lucide-react';

interface NavbarProps {
  onOpenGuide: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenGuide }) => {
  return (
    <header className="bg-slate-900 border-b border-slate-800 text-white sticky top-0 z-30 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-blue-400 flex items-center justify-center shadow-lg shadow-brand-500/20 ring-1 ring-white/20">
            <ShieldCheck className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-extrabold text-xl tracking-tight text-white flex items-center">
                FileSure<span className="text-brand-400">.in</span>
              </span>
              <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-brand-500/20 text-brand-300 border border-brand-500/30">
                Official Records
              </span>
            </div>
            <p className="text-xs text-slate-400 hidden sm:block">
              MCA CIN & LLPIN Statutory Intelligence Checker
            </p>
          </div>
        </div>

        {/* Action controls */}
        <div className="flex items-center space-x-3">
          <div className="hidden md:flex items-center space-x-2 text-xs text-slate-400 bg-slate-800/80 px-3 py-1.5 rounded-lg border border-slate-700/60">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>MCA V3 Specification Compliant</span>
          </div>

          <button
            onClick={onOpenGuide}
            className="flex items-center space-x-1.5 text-xs font-medium text-slate-200 bg-slate-800 hover:bg-slate-700 hover:text-white px-3.5 py-2 rounded-lg transition-colors border border-slate-700 shadow-sm"
            title="Read MCA CIN & LLPIN structure specification"
          >
            <BookOpen className="w-4 h-4 text-brand-400" />
            <span>Format Guide</span>
          </button>
        </div>
      </div>
    </header>
  );
};
