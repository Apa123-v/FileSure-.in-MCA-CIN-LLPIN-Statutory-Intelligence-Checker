import React from 'react';
import { ParseResult } from '../types';
import { 
  X, 
  CheckCircle2, 
  AlertTriangle, 
  Building2, 
  Calendar, 
  MapPin, 
  Briefcase, 
  Hash, 
  Copy, 
  Check,
  Info
} from 'lucide-react';

interface DetailModalProps {
  item: ParseResult | null;
  onClose: () => void;
}

export const DetailModal: React.FC<DetailModalProps> = ({ item, onClose }) => {
  const [copied, setCopied] = React.useState(false);

  if (!item) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(JSON.stringify(item, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-200">
      <div 
        className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full border border-slate-200 overflow-hidden relative my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-slate-900 px-4 sm:px-6 py-4 sm:py-5 text-white flex items-start sm:items-center justify-between gap-3">
          <div className="flex items-start sm:items-center space-x-3 min-w-0 flex-1">
            <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex-shrink-0 flex items-center justify-center ${
              item.isValid ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
            }`}>
              {item.isValid ? <CheckCircle2 className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <span className="font-mono text-sm sm:text-lg font-bold tracking-tight sm:tracking-wider break-all">
                  {item.cleanedInput}
                </span>
                <span className={`text-[10px] sm:text-[11px] font-semibold px-2 py-0.5 rounded-full whitespace-nowrap flex-shrink-0 ${
                  item.isValid 
                    ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                }`}>
                  {item.isValid ? 'Valid Record' : 'Invalid Record'}
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-slate-400 mt-1 truncate">
                Line #{item.lineNumber} • {item.entityType} • {item.listingStatus}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 flex-shrink-0 flex items-center justify-center transition"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 space-y-5 sm:space-y-6 max-h-[75vh] overflow-y-auto">
          {/* Segment Visualizer Bar */}
          <div>
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
              Character Segmentation Anatomy
            </h4>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
              <div className="flex flex-wrap gap-1 font-mono text-sm sm:text-base">
                {item.segments.map((seg, idx) => (
                  <span
                    key={idx}
                    className={`px-2 py-1 rounded-md font-bold transition shadow-sm ${
                      !seg.isValid
                        ? 'bg-rose-100 text-rose-900 border border-rose-300'
                        : seg.colorScheme === 'emerald'
                        ? 'bg-emerald-100 text-emerald-900 border border-emerald-300'
                        : seg.colorScheme === 'purple'
                        ? 'bg-purple-100 text-purple-900 border border-purple-300'
                        : seg.colorScheme === 'indigo'
                        ? 'bg-indigo-100 text-indigo-900 border border-indigo-300'
                        : seg.colorScheme === 'amber'
                        ? 'bg-amber-100 text-amber-900 border border-amber-300'
                        : seg.colorScheme === 'slate'
                        ? 'bg-slate-200 text-slate-800 border border-slate-300'
                        : 'bg-blue-100 text-blue-900 border border-blue-300'
                    }`}
                    title={`${seg.label}: ${seg.meaning}`}
                  >
                    {seg.code}
                  </span>
                ))}
              </div>
              <p className="text-[11px] text-slate-400 mt-2 flex items-center space-x-1">
                <Info className="w-3.5 h-3.5" />
                <span>Hover or review each color-coded chunk below to inspect official legal meaning.</span>
              </p>
            </div>
          </div>

          {/* Validation Diagnostics / Errors */}
          {item.errors.length > 0 && (
            <div className="p-4 rounded-xl bg-rose-50 border border-rose-200">
              <h5 className="text-xs font-bold text-rose-900 uppercase tracking-wider flex items-center space-x-1.5 mb-2">
                <AlertTriangle className="w-4 h-4 text-rose-600" />
                <span>Format Violations ({item.errors.length})</span>
              </h5>
              <ul className="space-y-1.5 text-xs text-rose-800">
                {item.errors.map((err, i) => (
                  <li key={i} className="flex items-start space-x-2">
                    <span className="text-rose-500 font-bold">•</span>
                    <span>{err}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Warnings */}
          {item.warnings.length > 0 && (
            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-800">
              <span className="font-bold">Notice:</span> {item.warnings.join(' ')}
            </div>
          )}

          {/* Key Extracted Metadata Grid */}
          <div>
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
              Deconstructed Record Details
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Entity Type & Listing */}
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <div className="text-[11px] font-semibold text-slate-400 uppercase">Entity Classification</div>
                <div className="text-sm font-bold text-slate-800 mt-0.5 flex items-center space-x-2">
                  <Building2 className="w-4 h-4 text-brand-600" />
                  <span>{item.entityType} ({item.listingStatus})</span>
                </div>
                <div className="text-xs text-slate-500 mt-1">
                  {item.entityType === 'Company' 
                    ? (item.listingStatus === 'Listed' ? 'Quoted on stock exchange' : 'Unquoted / Private equity')
                    : 'Limited Liability Partnership Act, 2008'}
                </div>
              </div>

              {/* State */}
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <div className="text-[11px] font-semibold text-slate-400 uppercase">Registered State / UT</div>
                <div className="text-sm font-bold text-slate-800 mt-0.5 flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-indigo-600" />
                  <span>{item.stateName}</span>
                </div>
                <div className="text-xs text-slate-500 mt-1">
                  {item.stateCode !== 'N/A' ? `MCA Jurisdiction Code: ${item.stateCode}` : 'Centrally managed by MCA'}
                </div>
              </div>

              {/* Year */}
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <div className="text-[11px] font-semibold text-slate-400 uppercase">Year of Incorporation</div>
                <div className="text-sm font-bold text-slate-800 mt-0.5 flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-amber-600" />
                  <span>{item.yearOfIncorporation ? `${item.yearOfIncorporation}` : 'Not encoded in LLPIN'}</span>
                </div>
                <div className="text-xs text-slate-500 mt-1">
                  {item.yearOfIncorporation 
                    ? `Registered ${new Date().getFullYear() - item.yearOfIncorporation} years ago`
                    : 'Allotted via FiLLiP centralized sequence'}
                </div>
              </div>

              {/* Company Legal Structure */}
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                <div className="text-[11px] font-semibold text-slate-400 uppercase">Company Structure / Ownership</div>
                <div className="text-sm font-bold text-slate-800 mt-0.5 flex items-center space-x-2">
                  <Briefcase className="w-4 h-4 text-blue-600" />
                  <span>{item.companyTypeName}</span>
                </div>
                <div className="text-xs text-slate-500 mt-1">
                  Code: <span className="font-mono font-bold text-slate-700">{item.companyTypeCode}</span>
                </div>
              </div>

              {/* Industry / NIC Code */}
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 sm:col-span-2">
                <div className="text-[11px] font-semibold text-slate-400 uppercase">Economic Activity (NIC Code)</div>
                <div className="text-sm font-bold text-slate-800 mt-0.5">
                  {item.industryDescription}
                </div>
                <div className="text-xs text-slate-500 mt-1">
                  {item.industryNicCode !== 'N/A' 
                    ? `National Industrial Classification (NIC) Code: ${item.industryNicCode}`
                    : 'LLPIN does not encode NIC industry classification'}
                </div>
              </div>

              {/* RoC Serial */}
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 sm:col-span-2">
                <div className="text-[11px] font-semibold text-slate-400 uppercase">Registration Sequence Allotment</div>
                <div className="text-sm font-bold text-slate-800 mt-0.5 flex items-center space-x-2">
                  <Hash className="w-4 h-4 text-slate-500" />
                  <span className="font-mono">{item.registrationNumber || 'N/A'}</span>
                </div>
                <div className="text-xs text-slate-500 mt-1">
                  Unique sequential serial allotted by Registrar of Companies (RoC).
                </div>
              </div>
            </div>
          </div>

          {/* Segment Details Breakdown Table */}
          <div>
            <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
              Granular Segment Inspection
            </h4>
            <div className="border border-slate-200 rounded-xl overflow-x-auto text-xs">
              <table className="w-full text-left min-w-[480px] sm:min-w-0">
                <thead className="bg-slate-100 text-slate-700 font-semibold border-b border-slate-200">
                  <tr>
                    <th className="py-2 px-3">Segment</th>
                    <th className="py-2 px-3">Value</th>
                    <th className="py-2 px-3">Statutory Meaning</th>
                    <th className="py-2 px-3 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {item.segments.map((seg, i) => (
                    <tr key={i} className="hover:bg-slate-50/80">
                      <td className="py-2 px-3 font-medium text-slate-800">
                        {seg.label}
                      </td>
                      <td className="py-2 px-3 font-mono font-bold text-slate-900">
                        {seg.code}
                      </td>
                      <td className="py-2 px-3 text-slate-600">
                        {seg.meaning}
                        {seg.notes && <div className="text-[11px] text-slate-400">{seg.notes}</div>}
                      </td>
                      <td className="py-2 px-3 text-right">
                        {seg.isValid ? (
                          <span className="inline-flex items-center text-emerald-600 font-semibold">
                            <Check className="w-3.5 h-3.5 mr-1" /> Valid
                          </span>
                        ) : (
                          <span className="inline-flex items-center text-rose-600 font-semibold">
                            <AlertTriangle className="w-3.5 h-3.5 mr-1" /> Error
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-50 px-6 py-3.5 border-t border-slate-200 flex items-center justify-between">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center space-x-1.5 text-xs font-semibold text-slate-700 hover:text-slate-900 bg-white border border-slate-300 px-3 py-1.5 rounded-lg shadow-sm hover:bg-slate-50 transition"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied JSON!' : 'Copy JSON'}</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 px-4 py-2 rounded-lg transition"
          >
            Close Inspector
          </button>
        </div>
      </div>
    </div>
  );
};
