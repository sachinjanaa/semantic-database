
import React, { useState } from 'react';
import { Search, Loader2, ArrowRight } from 'lucide-react';

interface SearchBarProps {
  onSearch: (query: string) => void;
  isLoading: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch, isLoading }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query.trim());
    }
  };

  const examples = [
    "Where is customer signup info stored?",
    "Find transaction amount column",
    "List of all product categories",
    "How to join user profile with orders?"
  ];

  return (
    <div className="w-full max-w-3xl mx-auto">
      <form onSubmit={handleSubmit} className="relative group">
        <div className="absolute inset-0 bg-primary-500/20 blur-xl group-focus-within:bg-primary-500/30 transition-all rounded-full" />
        <div className="relative flex items-center bg-white dark:bg-slate-800 rounded-full border border-slate-200 dark:border-slate-700 shadow-xl overflow-hidden focus-within:ring-2 focus-within:ring-primary-500/40 transition-all">
          <div className="pl-6 text-slate-400">
            <Search className="w-6 h-6" />
          </div>
          <input
            type="text"
            className="w-full py-5 px-4 bg-transparent border-none focus:ring-0 text-lg dark:text-white placeholder-slate-400"
            placeholder="Where is customer signup info stored?"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            type="submit"
            disabled={isLoading || !query.trim()}
            className="mr-2 p-3 bg-primary-600 hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-full transition-all active:scale-95"
          >
            {isLoading ? (
              <Loader2 className="w-6 h-6 animate-spin" />
            ) : (
              <ArrowRight className="w-6 h-6" />
            )}
          </button>
        </div>
      </form>

      <div className="mt-4 flex flex-wrap gap-2 justify-center">
        {examples.map((example, idx) => (
          <button
            key={idx}
            onClick={() => {
              setQuery(example);
              onSearch(example);
            }}
            className="text-sm px-4 py-1.5 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-full hover:bg-primary-50 dark:hover:bg-primary-900/30 hover:text-primary-600 transition-colors border border-slate-200 dark:border-slate-700"
          >
            {example}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SearchBar;
