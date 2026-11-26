import React from 'react';
import { ShieldCheck, ExternalLink } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 text-slate-400 py-10 mt-12 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center space-x-3 text-center md:text-left">
            <div className="w-8 h-8 rounded-lg bg-brand-600 flex items-center justify-center text-white">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-white text-sm">
                FileSure<span className="text-brand-400">.in</span>
              </div>
              <p className="text-slate-400 text-[11px]">
                The official records platform for Indian companies, LLPs, filings and MCA documents.
              </p>
            </div>
          </div>

          {/* Legal / Disclaimer */}
          <div className="text-center md:text-right text-[11px] text-slate-400 max-w-md">
            <p>
              Corporate Identification Numbers (CIN) and LLPINs are validated according to the official specifications of the Ministry of Corporate Affairs (MCA), Government of India.
            </p>
            <p className="mt-1 text-slate-400">
              Designed for Chartered Accountants, corporate legal counsels, and compliance teams.
            </p>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px]">
          <div>
            © {new Date().getFullYear()} FileSure. Built with modern AI tooling & engineering craftsmanship.
          </div>
          <div className="flex items-center space-x-4">
            <a 
              href="https://www.mca.gov.in" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:text-slate-200 transition flex items-center space-x-1"
            >
              <span>MCA V3 Portal</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <span>•</span>
            <span className="text-slate-400">Assignment Submission</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
