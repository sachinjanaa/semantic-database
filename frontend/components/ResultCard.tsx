
import React, { useState, useEffect } from 'react';
import { Copy, Check, Table2, LayoutGrid, Code2, Sparkles, Loader2, Info } from 'lucide-react';
import { SearchResult, ExplanationResponse } from '../types';
import { getAiEnhancement } from '../services/api';

interface ResultCardProps {
  result: SearchResult;
  searchQuery: string;
}

const ResultCard: React.FC<ResultCardProps> = ({ result, searchQuery }) => {
  const [copied, setCopied] = useState(false);
  const [showAi, setShowAi] = useState(false);
  const [aiData, setAiData] = useState<ExplanationResponse | null>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(`${result.table}.${result.column}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleAiEnhance = async () => {
    if (aiData) {
      setShowAi(!showAi);
      return;
    }
    
    setIsAiLoading(true);
    try {
      const data = await getAiEnhancement(searchQuery, result);
      setAiData(data);
      setShowAi(true);
    } catch (err) {
      console.error("AI enhancement failed", err);
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <div className="group relative bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden">
      <div className="absolute top-0 left-0 w-1.5 h-full bg-primary-500" />
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-primary-50 dark:bg-primary-900/30 rounded-xl text-primary-600 transition-colors">
              <Table2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Table</h3>
              <p className="text-lg font-bold text-slate-900 dark:text-white leading-tight">{result.table}</p>
            </div>
          </div>
          <div className="flex flex-col items-end">
            <div className="flex items-center gap-1.5 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 px-3 py-1 rounded-full text-xs font-semibold">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              {Math.round((result.score || 0) * 100)}% Match
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 mb-4">
          <div className="p-2.5 bg-slate-50 dark:bg-slate-700/50 rounded-xl text-slate-500 dark:text-slate-400">
            <LayoutGrid className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Column</h3>
            <p className="text-lg font-semibold text-slate-800 dark:text-slate-200">{result.column}</p>
          </div>
        </div>

        <div className="mb-6">
          <h3 className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-2">Description</h3>
          <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
            {result.description}
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={copyToClipboard}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 font-medium rounded-xl transition-colors"
          >
            {copied ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Copied' : 'Copy ID'}
          </button>
          
          <button
            onClick={handleAiEnhance}
            disabled={isAiLoading}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-xl transition-all active:scale-95 disabled:opacity-70"
          >
            {isAiLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Sparkles className="w-4 h-4" />
            )}
            AI Insights
          </button>
        </div>
      </div>

      {showAi && aiData && (
        <div className="p-6 border-t border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 animate-in slide-in-from-top duration-300">
          <div className="flex items-start gap-3 mb-4">
            <Info className="w-5 h-5 text-primary-500 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-1">Why this fits:</h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 italic">
                "{aiData.explanation}"
              </p>
            </div>
          </div>
          
          <div className="bg-slate-900 rounded-xl p-4 relative overflow-hidden group/code">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">SQL Preview</span>
              <Code2 className="w-4 h-4 text-slate-600" />
            </div>
            <code className="text-primary-400 text-sm font-mono block whitespace-pre-wrap break-all">
              {aiData.sqlPreview}
            </code>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResultCard;
