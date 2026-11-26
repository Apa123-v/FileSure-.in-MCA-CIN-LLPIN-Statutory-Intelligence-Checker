import React, { useState, useMemo } from 'react';
import { ParseResult } from '../types';
import { exportToCSV, exportToJSON } from '../utils/export';
import { 
  Search, 
  FileSpreadsheet, 
  FileCode, 
  AlertCircle, 
  CheckCircle2, 
  Building2, 
  ChevronLeft, 
  ChevronRight, 
  Copy, 
  Check,
  Eye
} from 'lucide-react';

interface ResultsTableProps {
  results: ParseResult[];
  onSelectResult: (result: ParseResult) => void;
  onLoadSample: () => void;
}

type FilterTab = 'all' | 'valid' | 'invalid' | 'company' | 'llp' | 'listed' | 'unlisted';

export const ResultsTable: React.FC<ResultsTableProps> = ({
  results,
  onSelectResult,
  onLoadSample,
}) => {
  const [activeTab, setActiveTab] = useState<FilterTab>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState<number>(25);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Copy identifier helper
  const handleCopyIdentifier = (text: string, id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  // Filtered dataset
  const filteredResults = useMemo(() => {
    return results.filter((item) => {
      // Tab filter
      if (activeTab === 'valid' && !item.isValid) return false;
      if (activeTab === 'invalid' && item.isValid) return false;
      if (activeTab === 'company' && item.entityType !== 'Company') return false;
      if (activeTab === 'llp' && item.entityType !== 'LLP') return false;
      if (activeTab === 'listed' && item.listingStatus !== 'Listed') return false;
      if (activeTab === 'unlisted' && item.listingStatus !== 'Unlisted') return false;

      // Search query filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesInput = item.cleanedInput.toLowerCase().includes(q);
        const matchesState = (item.stateName || '').toLowerCase().includes(q) || (item.stateCode || '').toLowerCase().includes(q);
        const matchesType = (item.companyTypeName || '').toLowerCase().includes(q) || (item.companyTypeCode || '').toLowerCase().includes(q);
        const matchesIndustry = (item.industryDescription || '').toLowerCase().includes(q);
        const matchesYear = item.yearOfIncorporation ? String(item.yearOfIncorporation).includes(q) : false;
        const matchesErrors = item.errors.some(err => err.toLowerCase().includes(q));

        if (!matchesInput && !matchesState && !matchesType && !matchesIndustry && !matchesYear && !matchesErrors) {
          return false;
        }
      }

      return true;
    });
  }, [results, activeTab, searchQuery]);

  // Reset page on search/filter changes
  React.useEffect(() => {
    setCurrentPage(1);
  }, [activeTab, searchQuery]);

  // Pagination calculation
  const totalItems = filteredResults.length;
  const effectivePageSize = pageSize === -1 ? totalItems : pageSize;
  const totalPages = Math.max(1, Math.ceil(totalItems / (effectivePageSize || 1)));
  const startIndex = (currentPage - 1) * effectivePageSize;
  const paginatedItems = useMemo(() => {
    if (pageSize === -1) return filteredResults;
    return filteredResults.slice(startIndex, startIndex + effectivePageSize);
  }, [filteredResults, startIndex, effectivePageSize, pageSize]);

  // Empty state handling
  if (results.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-8 sm:p-12 text-center shadow-sm">
        <div className="w-16 h-16 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-4">
          <Building2 className="w-8 h-8" />
        </div>
        <h3 className="text-lg font-bold text-slate-800">
          No Corporate Records Evaluated Yet
        </h3>
        <p className="text-sm text-slate-500 max-w-md mx-auto mt-1 mb-6">
          Paste a list of 21-character CINs or LLPINs in the input box above, or click below to explore authentic sample MCA records.
        </p>
        <button
          onClick={onLoadSample}
          className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 shadow-md transition"
        >
          <span>Load Blue-Chip Sample Batch</span>
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm overflow-hidden mb-12">
      {/* Top Filter & Toolbar */}
      <div className="p-4 sm:p-6 border-b border-slate-200 bg-slate-50/50">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Filter Tabs */}
          <div className="flex items-center space-x-1 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                activeTab === 'all'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'bg-white text-slate-600 hover:bg-slate-200/70 border border-slate-200'
              }`}
            >
              All Records ({results.length})
            </button>
            <button
              onClick={() => setActiveTab('valid')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                activeTab === 'valid'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'bg-white text-emerald-700 hover:bg-emerald-50 border border-emerald-200'
              }`}
            >
              Valid ({results.filter(r => r.isValid).length})
            </button>
            <button
              onClick={() => setActiveTab('invalid')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                activeTab === 'invalid'
                  ? 'bg-rose-600 text-white shadow-sm'
                  : 'bg-white text-rose-700 hover:bg-rose-50 border border-rose-200'
              }`}
            >
              Errors ({results.filter(r => !r.isValid).length})
            </button>
            <button
              onClick={() => setActiveTab('company')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                activeTab === 'company'
                  ? 'bg-brand-600 text-white shadow-sm'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              Companies ({results.filter(r => r.entityType === 'Company').length})
            </button>
            <button
              onClick={() => setActiveTab('llp')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                activeTab === 'llp'
                  ? 'bg-purple-600 text-white shadow-sm'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              LLPs ({results.filter(r => r.entityType === 'LLP').length})
            </button>
            <button
              onClick={() => setActiveTab('listed')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition ${
                activeTab === 'listed'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              Listed ({results.filter(r => r.listingStatus === 'Listed').length})
            </button>
          </div>

          {/* Search & Export Buttons */}
          <div className="flex flex-wrap items-center gap-2.5">
            {/* Search Input */}
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search CIN, state, type..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-xs bg-white border border-slate-200 rounded-lg text-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-2 text-xs text-slate-400 hover:text-slate-600"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Export Dropdown / Buttons */}
            <div className="flex items-center space-x-1.5">
              <button
                type="button"
                onClick={() => exportToCSV(results)}
                className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 shadow-sm transition"
                title="Download CSV spreadsheet"
              >
                <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
                <span>Export CSV</span>
              </button>

              <button
                type="button"
                onClick={() => exportToJSON(results)}
                className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 shadow-sm transition"
                title="Download JSON dataset"
              >
                <FileCode className="w-3.5 h-3.5 text-blue-600" />
                <span>JSON</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Desktop / Laptop Table View */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-100/80 text-[11px] font-bold uppercase tracking-wider text-slate-600 border-b border-slate-200 select-none">
              <th className="py-3 px-3.5 w-12 text-center">#</th>
              <th className="py-3 px-3">Identifier</th>
              <th className="py-3 px-3">Status</th>
              <th className="py-3 px-3">Entity Type</th>
              <th className="py-3 px-3">Listing</th>
              <th className="py-3 px-3">State / UT</th>
              <th className="py-3 px-3">Year</th>
              <th className="py-3 px-3">Company Type</th>
              <th className="py-3 px-3">Industry / Activity</th>
              <th className="py-3 px-3.5 text-right">Inspect</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 text-xs">
            {paginatedItems.map((item) => (
              <tr
                key={item.id}
                onClick={() => onSelectResult(item)}
                className="hover:bg-slate-50/90 transition cursor-pointer group"
              >
                {/* Line number */}
                <td className="py-3 px-3.5 text-center text-slate-400 font-mono text-[11px]">
                  {item.lineNumber}
                </td>

                {/* Cleaned Identifier */}
                <td className="py-3 px-3 font-mono font-bold text-slate-900 group-hover:text-brand-600 transition flex items-center space-x-1.5">
                  <span>{item.cleanedInput}</span>
                  <button
                    onClick={(e) => handleCopyIdentifier(item.cleanedInput, item.id, e)}
                    className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-slate-700 p-1 transition"
                    title="Copy identifier"
                  >
                    {copiedId === item.id ? (
                      <Check className="w-3 h-3 text-emerald-600" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                  </button>
                </td>

                {/* Validation Status */}
                <td className="py-3 px-3">
                  {item.isValid ? (
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <CheckCircle2 className="w-3 h-3 mr-1 text-emerald-600" />
                      Valid
                    </span>
                  ) : (
                    <span 
                      className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-rose-50 text-rose-700 border border-rose-200"
                      title={item.errors.join(' | ')}
                    >
                      <AlertCircle className="w-3 h-3 mr-1 text-rose-600" />
                      Invalid ({item.errors.length})
                    </span>
                  )}
                </td>

                {/* Entity Type */}
                <td className="py-3 px-3">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-md font-semibold text-[11px] ${
                    item.entityType === 'Company'
                      ? 'bg-blue-50 text-blue-700 border border-blue-200'
                      : item.entityType === 'LLP'
                      ? 'bg-purple-50 text-purple-700 border border-purple-200'
                      : 'bg-slate-100 text-slate-600'
                  }`}>
                    {item.entityType}
                  </span>
                </td>

                {/* Listing Status */}
                <td className="py-3 px-3">
                  {item.listingStatus === 'Listed' ? (
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-100/70 text-emerald-800">
                      Listed
                    </span>
                  ) : item.listingStatus === 'Unlisted' ? (
                    <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-700">
                      Unlisted
                    </span>
                  ) : (
                    <span className="text-slate-400">—</span>
                  )}
                </td>

                {/* State */}
                <td className="py-3 px-3 text-slate-800 font-medium">
                  {item.stateCode !== 'N/A' && item.stateCode ? (
                    <div className="flex items-center space-x-1.5">
                      <span className="font-mono text-[11px] bg-slate-100 px-1 py-0.5 rounded text-slate-600 border border-slate-200">
                        {item.stateCode}
                      </span>
                      <span className="truncate max-w-[120px]" title={item.stateName}>
                        {item.stateName}
                      </span>
                    </div>
                  ) : (
                    <span className="text-slate-400 text-xs italic">N/A (LLP)</span>
                  )}
                </td>

                {/* Incorporation Year */}
                <td className="py-3 px-3 font-mono font-medium text-slate-800">
                  {item.yearOfIncorporation ?? (
                    <span className="text-slate-400 text-xs italic">N/A</span>
                  )}
                </td>

                {/* Company Type */}
                <td className="py-3 px-3">
                  <div className="flex items-center space-x-1.5">
                    {item.companyTypeCode && item.companyTypeCode !== 'N/A' && (
                      <span className="font-mono font-bold text-[11px] px-1.5 py-0.5 rounded bg-slate-100 text-slate-800 border border-slate-200">
                        {item.companyTypeCode}
                      </span>
                    )}
                    <span className="truncate max-w-[130px] text-slate-700" title={item.companyTypeName}>
                      {item.companyTypeName}
                    </span>
                  </div>
                </td>

                {/* Industry / Activity */}
                <td className="py-3 px-3 text-slate-600 max-w-[180px]">
                  <span className="truncate block" title={item.industryDescription}>
                    {item.industryDescription}
                  </span>
                </td>

                {/* Action button */}
                <td className="py-3 px-3.5 text-right">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectResult(item);
                    }}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-brand-600 hover:bg-brand-50 transition"
                    title="Inspect granular breakdown"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View (< 768px) */}
      <div className="block md:hidden divide-y divide-slate-200">
        {paginatedItems.map((item) => (
          <div
            key={item.id}
            onClick={() => onSelectResult(item)}
            className="p-4 hover:bg-slate-50 transition cursor-pointer"
          >
            <div className="flex items-center justify-between mb-1.5">
              <span className="font-mono font-bold text-sm text-slate-900">
                {item.cleanedInput}
              </span>
              {item.isValid ? (
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <CheckCircle2 className="w-3 h-3 mr-1 text-emerald-600" /> Valid
                </span>
              ) : (
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-rose-50 text-rose-700 border border-rose-200">
                  <AlertCircle className="w-3 h-3 mr-1 text-rose-600" /> Invalid
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-600 mb-2">
              <span className="font-semibold text-slate-800">{item.entityType}</span>
              <span>•</span>
              <span>{item.listingStatus}</span>
              {item.stateCode !== 'N/A' && (
                <>
                  <span>•</span>
                  <span>{item.stateName} ({item.stateCode})</span>
                </>
              )}
              {item.yearOfIncorporation && (
                <>
                  <span>•</span>
                  <span>Year: {item.yearOfIncorporation}</span>
                </>
              )}
            </div>

            <div className="text-xs text-slate-500">
              <span className="font-medium text-slate-700">{item.companyTypeName}</span>
            </div>

            {/* Error Preview */}
            {item.errors.length > 0 && (
              <div className="mt-2 text-[11px] text-rose-700 bg-rose-50 p-2 rounded-lg border border-rose-100">
                <span className="font-semibold">Issue:</span> {item.errors[0]}
                {item.errors.length > 1 && ` (+${item.errors.length - 1} more)`}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Pagination Footer */}
      <div className="p-4 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600">
        <div className="flex items-center space-x-2">
          <span>
            Showing <strong className="text-slate-800">{totalItems > 0 ? startIndex + 1 : 0}</strong> to{' '}
            <strong className="text-slate-800">
              {Math.min(startIndex + effectivePageSize, totalItems)}
            </strong>{' '}
            of <strong className="text-slate-800">{totalItems}</strong> records
          </span>

          {/* Page size selector */}
          <div className="flex items-center space-x-1 ml-3 border-l border-slate-300 pl-3">
            <span className="text-slate-500 hidden sm:inline">Per page:</span>
            <select
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="bg-white border border-slate-200 rounded px-2 py-1 text-xs text-slate-700 focus:outline-none"
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
              <option value={-1}>All ({totalItems})</option>
            </select>
          </div>
        </div>

        {/* Page Nav Controls */}
        {pageSize !== -1 && totalPages > 1 && (
          <div className="flex items-center space-x-1">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition"
              title="Previous Page"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <span className="px-3 py-1 font-semibold text-slate-800">
              Page {currentPage} of {totalPages}
            </span>

            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="p-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition"
              title="Next Page"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
