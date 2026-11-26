import React from 'react';
import { SummaryStats } from '../types';
import { CheckCircle2, AlertTriangle, Zap, TrendingUp } from 'lucide-react';

interface StatsCardsProps {
  stats: SummaryStats;
}

export const StatsCards: React.FC<StatsCardsProps> = ({ stats }) => {
  if (stats.total === 0) return null;

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
      {/* Total Processed */}
      <div className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-sm relative overflow-hidden group hover:border-brand-300 transition-all">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
            Total Analyzed
          </span>
          <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
            <Zap className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-2 flex items-baseline space-x-2">
          <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {stats.total.toLocaleString()}
          </span>
          <span className="text-xs font-medium text-slate-500">
            in {stats.avgParseTimeMs} ms
          </span>
        </div>
        <div className="mt-1 flex items-center space-x-1.5 text-xs text-slate-500">
          <span>{stats.companies} Co.</span>
          <span>•</span>
          <span>{stats.llps} LLP</span>
        </div>
      </div>

      {/* Valid Entities */}
      <div className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-sm relative overflow-hidden group hover:border-emerald-300 transition-all">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
            Valid Records
          </span>
          <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <CheckCircle2 className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-2 flex items-baseline space-x-2">
          <span className="text-2xl sm:text-3xl font-extrabold text-emerald-700 tracking-tight">
            {stats.valid.toLocaleString()}
          </span>
          <span className="text-xs font-semibold text-emerald-600">
            {stats.total > 0 ? `${Math.round((stats.valid / stats.total) * 100)}%` : '0%'}
          </span>
        </div>
        <div className="mt-1 text-xs text-slate-500">
          Statutory format verified
        </div>
      </div>

      {/* Market Listing Status */}
      <div className="bg-white p-4 rounded-xl border border-slate-200/90 shadow-sm relative overflow-hidden group hover:border-indigo-300 transition-all">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
            Market Listing
          </span>
          <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <TrendingUp className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-2 flex items-baseline space-x-2">
          <span className="text-2xl sm:text-3xl font-extrabold text-indigo-900 tracking-tight">
            {stats.listedCompanies}
          </span>
          <span className="text-xs font-semibold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800">
            Listed
          </span>
        </div>
        <div className="mt-1 text-xs text-slate-500">
          {stats.unlistedCompanies} unlisted companies
        </div>
      </div>

      {/* Invalid / Flagged */}
      <div className={`p-4 rounded-xl border shadow-sm relative overflow-hidden group transition-all ${
        stats.invalid > 0 
          ? 'bg-rose-50/40 border-rose-200 hover:border-rose-300' 
          : 'bg-white border-slate-200/90 hover:border-slate-300'
      }`}>
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
            Flagged / Invalid
          </span>
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
            stats.invalid > 0 ? 'bg-rose-100 text-rose-600' : 'bg-slate-100 text-slate-400'
          }`}>
            <AlertTriangle className="w-4 h-4" />
          </div>
        </div>
        <div className="mt-2 flex items-baseline space-x-2">
          <span className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${
            stats.invalid > 0 ? 'text-rose-700' : 'text-slate-700'
          }`}>
            {stats.invalid.toLocaleString()}
          </span>
          {stats.invalid > 0 && (
            <span className="text-xs font-semibold text-rose-600">
              Needs review
            </span>
          )}
        </div>
        <div className="mt-1 text-xs text-slate-500">
          {stats.invalid === 0 ? 'Zero syntax flaws' : 'Exact failure reasons pinpointed'}
        </div>
      </div>
    </div>
  );
};
