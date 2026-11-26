import { useState, useEffect, useMemo, useCallback } from 'react';
import { parseBulkInputs } from './utils/parser';
import { SAMPLE_PRESETS } from './data/mcaConstants';
import { ParseResult, SummaryStats } from './types';
import { Navbar } from './components/Navbar';
import { StatsCards } from './components/StatsCards';
import { InputSection } from './components/InputSection';
import { ResultsTable } from './components/ResultsTable';
import { DetailModal } from './components/DetailModal';
import { FormatGuideModal } from './components/FormatGuideModal';
import { Footer } from './components/Footer';
import { Sparkles } from 'lucide-react';

export function App() {
  // Initialize with the Blue-Chip mix so the page looks stunning on first load!
  const [inputText, setInputText] = useState<string>(SAMPLE_PRESETS.mix.data);
  const [results, setResults] = useState<ParseResult[]>([]);
  const [stats, setStats] = useState<SummaryStats>({
    total: 0,
    valid: 0,
    invalid: 0,
    companies: 0,
    llps: 0,
    listedCompanies: 0,
    unlistedCompanies: 0,
    avgParseTimeMs: 0
  });

  const [selectedItem, setSelectedItem] = useState<ParseResult | null>(null);
  const [isGuideOpen, setIsGuideOpen] = useState(false);

  // Parse logic
  const runAnalysis = useCallback((textToAnalyze: string) => {
    const { results: parsedResults, stats: calculatedStats } = parseBulkInputs(textToAnalyze);
    setResults(parsedResults);
    setStats(calculatedStats);
  }, []);

  // Run analysis whenever inputText changes (debounced for 500+ lines)
  useEffect(() => {
    const handler = setTimeout(() => {
      runAnalysis(inputText);
    }, 200);

    return () => clearTimeout(handler);
  }, [inputText, runAnalysis]);

  // Line count
  const lineCount = useMemo(() => {
    if (!inputText.trim()) return 0;
    return inputText.split(/\r?\n/).filter(line => line.trim().length > 0).length;
  }, [inputText]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Navbar */}
      <Navbar onOpenGuide={() => setIsGuideOpen(true)} />

      {/* Main Content Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {/* Hero Section */}
        <div className="mb-8">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-semibold bg-brand-50 text-brand-700 border border-brand-200/80 mb-3">
            <Sparkles className="w-3.5 h-3.5 text-brand-600" />
            <span>FileSure Regulatory Technology</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Indian Corporate & LLP Identity Intelligence
          </h1>
          <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-3xl leading-relaxed">
            Deconstruct, validate, and audit Indian Corporate Identity Numbers (<strong className="font-semibold text-slate-800">CIN</strong>) and Limited Liability Partnership Numbers (<strong className="font-semibold text-slate-800">LLPIN</strong>). Paste individual or hundreds of records to inspect listing status, incorporation year, state jurisdiction, ownership classification, and industry sectors.
          </p>
        </div>

        {/* Real-time Summary Cards */}
        <StatsCards stats={stats} />

        {/* Input Textarea & Presets Section */}
        <InputSection
          inputText={inputText}
          setInputText={setInputText}
          onAnalyze={() => runAnalysis(inputText)}
          lineCount={lineCount}
        />

        {/* Results Data Table & Actions */}
        <ResultsTable
          results={results}
          onSelectResult={(item) => setSelectedItem(item)}
          onLoadSample={() => setInputText(SAMPLE_PRESETS.mix.data)}
        />
      </main>

      {/* Modals & Slide-overs */}
      <DetailModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
      />

      <FormatGuideModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
      />

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
