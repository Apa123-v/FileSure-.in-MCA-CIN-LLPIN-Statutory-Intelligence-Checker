import React from 'react';
import { X, BookOpen, Building2, Scale } from 'lucide-react';
import { MCA_COMPANY_TYPES } from '../data/mcaConstants';

interface FormatGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FormatGuideModal: React.FC<FormatGuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-200">
      <div 
        className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full border border-slate-200 overflow-hidden relative my-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-slate-900 px-4 sm:px-6 py-4 sm:py-5 text-white flex items-center justify-between">
          <div className="flex items-center space-x-3 min-w-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-brand-500/20 text-brand-400 border border-brand-500/30 flex-shrink-0 flex items-center justify-center">
              <BookOpen className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h3 className="font-extrabold text-base sm:text-lg tracking-tight truncate">
                MCA Format Specification Guide
              </h3>
              <p className="text-[11px] sm:text-xs text-slate-400 truncate">
                Official statutory structure of Indian CINs and LLPINs
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 flex-shrink-0 flex items-center justify-center transition ml-2"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-4 sm:p-6 space-y-5 sm:space-y-6 max-h-[75vh] overflow-y-auto text-xs sm:text-sm text-slate-700">
          {/* CIN Structure Section */}
          <div>
            <div className="flex items-center space-x-2 text-slate-900 font-bold text-base mb-2">
              <Building2 className="w-5 h-5 text-brand-600" />
              <span>Corporate Identity Number (CIN) Structure</span>
            </div>
            <p className="text-xs text-slate-500 mb-3">
              A CIN is a unique 21-character alphanumeric code assigned by the Registrar of Companies (RoC) to every Indian company registered under the Companies Act, 2013 (or 1956).
            </p>

            {/* CIN Visual Breakdown Table */}
            <div className="border border-slate-200 rounded-xl overflow-x-auto text-xs">
              <table className="w-full text-left min-w-[520px] sm:min-w-0">
                <thead className="bg-slate-100 font-bold text-slate-800 border-b border-slate-200">
                  <tr>
                    <th className="py-2.5 px-3">Position</th>
                    <th className="py-2.5 px-3">Length</th>
                    <th className="py-2.5 px-3">Segment Name</th>
                    <th className="py-2.5 px-3">Example</th>
                    <th className="py-2.5 px-3">Statutory Explanation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 font-medium">
                  <tr>
                    <td className="py-2.5 px-3 font-mono font-bold text-brand-700">[1]</td>
                    <td className="py-2.5 px-3">1 char</td>
                    <td className="py-2.5 px-3 font-semibold text-slate-900">Listing Status</td>
                    <td className="py-2.5 px-3 font-mono">L / U</td>
                    <td className="py-2.5 px-3 text-slate-600">
                      <strong>L</strong> = Listed on Stock Exchange (BSE/NSE); <strong>U</strong> = Unlisted company.
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-mono font-bold text-purple-700">[2–6]</td>
                    <td className="py-2.5 px-3">5 digits</td>
                    <td className="py-2.5 px-3 font-semibold text-slate-900">NIC Economic Activity</td>
                    <td className="py-2.5 px-3 font-mono">17110</td>
                    <td className="py-2.5 px-3 text-slate-600">
                      National Industrial Classification (NIC) 5-digit code identifying line of business.
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-mono font-bold text-indigo-700">[7–8]</td>
                    <td className="py-2.5 px-3">2 letters</td>
                    <td className="py-2.5 px-3 font-semibold text-slate-900">State / UT Code</td>
                    <td className="py-2.5 px-3 font-mono">MH</td>
                    <td className="py-2.5 px-3 text-slate-600">
                      State where the registered office is located (e.g. MH, DL, KA, TN).
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-mono font-bold text-amber-700">[9–12]</td>
                    <td className="py-2.5 px-3">4 digits</td>
                    <td className="py-2.5 px-3 font-semibold text-slate-900">Incorporation Year</td>
                    <td className="py-2.5 px-3 font-mono">1973</td>
                    <td className="py-2.5 px-3 text-slate-600">
                      Calendar year of statutory incorporation (must be ≤ current year).
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-mono font-bold text-blue-700">[13–15]</td>
                    <td className="py-2.5 px-3">3 letters</td>
                    <td className="py-2.5 px-3 font-semibold text-slate-900">Company Classification</td>
                    <td className="py-2.5 px-3 font-mono">PLC</td>
                    <td className="py-2.5 px-3 text-slate-600">
                      Ownership / legal form (PTC, PLC, OPC, GOI, SGC, FTC, NPL, etc.).
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-mono font-bold text-slate-700">[16–21]</td>
                    <td className="py-2.5 px-3">6 digits</td>
                    <td className="py-2.5 px-3 font-semibold text-slate-900">RoC Registration Serial</td>
                    <td className="py-2.5 px-3 font-mono">019786</td>
                    <td className="py-2.5 px-3 text-slate-600">
                      Sequential serial number issued by the local Registrar of Companies.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* LLPIN Section */}
          <div>
            <div className="flex items-center space-x-2 text-slate-900 font-bold text-base mb-2">
              <Scale className="w-5 h-5 text-purple-600" />
              <span>LLPIN (Limited Liability Partnership Identification Number)</span>
            </div>
            <p className="text-xs text-slate-500 mb-2">
              LLPIN is assigned centrally to partnerships incorporated under the <em>Limited Liability Partnership Act, 2008</em>.
            </p>
            <div className="bg-purple-50/70 border border-purple-200 rounded-xl p-3 text-xs text-purple-900 space-y-1">
              <div>
                <strong>Standard Format:</strong> <code className="font-mono font-bold bg-white px-1.5 py-0.5 rounded border border-purple-200">AAA-1234</code> (3 letters, hyphen, 4 digits).
              </div>
              <div>
                <strong>Sequential Rollover:</strong> Numbers increment from <code className="font-mono">0001</code> to <code className="font-mono">9999</code>. Once exhausted, the prefix increments (<code className="font-mono">AAA</code> → <code className="font-mono">AAB</code> → <code className="font-mono">AAC</code>).
              </div>
              <div>
                <strong>Note on State & Year:</strong> Unlike a CIN, an LLPIN does not encode State or Year in the identifier; it is allotted chronologically from a unified national registry.
              </div>
            </div>
          </div>

          {/* MCA Company Classification Codes */}
          <div>
            <h4 className="font-bold text-slate-900 text-sm mb-2">
              MCA Company Ownership Classifications (Positions 13–15)
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {Object.values(MCA_COMPANY_TYPES).map((type) => (
                <div key={type.code} className="p-2.5 bg-slate-50 rounded-lg border border-slate-200">
                  <div className="flex items-center justify-between">
                    <span className="font-mono font-bold text-slate-900 bg-white px-1.5 py-0.5 rounded border border-slate-200">
                      {type.code}
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium">
                      {type.legalAct}
                    </span>
                  </div>
                  <div className="font-semibold text-slate-800 mt-1">
                    {type.name}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    {type.description}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-50 px-6 py-3 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="text-xs font-semibold text-white bg-slate-900 hover:bg-slate-800 px-4 py-2 rounded-lg transition"
          >
            Close Guide
          </button>
        </div>
      </div>
    </div>
  );
};
