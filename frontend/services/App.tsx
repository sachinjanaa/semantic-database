
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import SearchBar from './components/SearchBar';
import ResultCard from './components/ResultCard';
import { SearchResult, HistoryItem } from './types';
import { performSearch } from './services/api';
import { 
  History, 
  Database, 
  Trash2, 
  AlertCircle, 
  Zap, 
  Layers, 
  SearchX,
  Sparkles
} from 'lucide-react';

const App: React.FC = () => {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark' || 
      (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });
  
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>(() => {
    const saved = localStorage.getItem('search_history');
    return saved ? JSON.parse(saved) : [];
  });
  const [currentQuery, setCurrentQuery] = useState('');

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('search_history', JSON.stringify(history));
  }, [history]);

  const handleSearch = async (query: string) => {
    setIsLoading(true);
    setError(null);
    setCurrentQuery(query);
    
    // Add to history
    setHistory(prev => {
      const filtered = prev.filter(h => h.query.toLowerCase() !== query.toLowerCase());
      return [{ id: Date.now().toString(), query, timestamp: Date.now() }, ...filtered].slice(0, 10);
    });

    try {
      const data = await performSearch(query);
      setResults(data);
    } catch (err) {
      setError("Failed to connect to the backend. Please ensure the FastAPI server is running at http://localhost:8000.");
      setResults([]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearHistory = () => setHistory([]);
  const removeHistoryItem = (id: string) => setHistory(prev => prev.filter(i => i.id !== id));

  return (
    <div className="min-h-screen flex flex-col transition-colors duration-300">
      <Navbar darkMode={darkMode} toggleDarkMode={() => setDarkMode(!darkMode)} />

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative pt-16 pb-20 overflow-hidden bg-gradient-blue">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
            <div className="absolute top-10 left-10 w-64 h-64 bg-primary-400 rounded-full blur-[100px]" />
            <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-500 rounded-full blur-[120px]" />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-full text-sm font-bold mb-6 animate-bounce">
              <Sparkles className="w-4 h-4" />
              AI-Powered Discovery
            </div>
            
            <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 dark:text-white mb-6 tracking-tight">
              Semantic Database <span className="gradient-text">Search</span>
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              Skip the complex SQL schemas. Search through your tables and columns using natural language and discover hidden data relationships.
            </p>

            <SearchBar onSearch={handleSearch} isLoading={isLoading} />
          </div>
        </section>

        {/* Content Area */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex flex-col lg:flex-row gap-8">
            
            {/* Sidebar / History */}
            <aside className="w-full lg:w-72 shrink-0">
              <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm">
                <div className="flex justify-between items-center mb-6">
                  <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white">
                    <History className="w-5 h-5 text-primary-500" />
                    Recent Queries
                  </div>
                  {history.length > 0 && (
                    <button 
                      onClick={clearHistory}
                      className="text-xs text-slate-400 hover:text-red-500 transition-colors"
                    >
                      Clear all
                    </button>
                  )}
                </div>

                <div className="space-y-2">
                  {history.length === 0 ? (
                    <p className="text-sm text-slate-400 italic">No search history yet.</p>
                  ) : (
                    history.map((item) => (
                      <div key={item.id} className="group flex items-center justify-between gap-2 p-2 hover:bg-slate-50 dark:hover:bg-slate-700/50 rounded-lg transition-colors cursor-pointer">
                        <span 
                          className="text-sm text-slate-600 dark:text-slate-400 truncate flex-grow"
                          onClick={() => handleSearch(item.query)}
                        >
                          {item.query}
                        </span>
                        <button 
                          onClick={() => removeHistoryItem(item.id)}
                          className="opacity-0 group-hover:opacity-100 p-1 text-slate-300 hover:text-red-500 transition-all"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))
                  )}
                </div>

                <hr className="my-6 border-slate-100 dark:border-slate-700" />

                <div className="space-y-6">
                  <div>
                    <div className="flex items-center gap-2 font-bold text-slate-900 dark:text-white mb-2">
                      <Zap className="w-5 h-5 text-yellow-500" />
                      Quick Tips
                    </div>
                    <ul className="text-sm text-slate-500 space-y-2">
                      <li className="flex gap-2"><span className="text-primary-500">•</span> Use descriptive questions</li>
                      <li className="flex gap-2"><span className="text-primary-500">•</span> Mention business terms</li>
                      <li className="flex gap-2"><span className="text-primary-500">•</span> Try "Where is X stored?"</li>
                    </ul>
                  </div>
                </div>
              </div>
            </aside>

            {/* Results Grid */}
            <div className="flex-grow">
              {error && (
                <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 p-6 rounded-2xl flex items-start gap-4 mb-8">
                  <div className="p-2 bg-red-100 dark:bg-red-800 rounded-full text-red-600 dark:text-red-200">
                    <AlertCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-red-900 dark:text-red-200 mb-1">Search Error</h3>
                    <p className="text-red-700 dark:text-red-300 text-sm">{error}</p>
                  </div>
                </div>
              )}

              {isLoading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[1, 2, 3, 4].map((n) => (
                    <div key={n} className="bg-slate-100 dark:bg-slate-800 animate-pulse h-64 rounded-2xl" />
                  ))}
                </div>
              ) : results.length > 0 ? (
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      <Layers className="w-6 h-6 text-primary-500" />
                      Showing {results.length} Matches
                    </h2>
                    <span className="text-sm text-slate-500">Sorted by relevance</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {results.map((res, i) => (
                      <ResultCard 
                        key={`${res.table}-${res.column}-${i}`} 
                        result={res} 
                        searchQuery={currentQuery}
                      />
                    ))}
                  </div>
                </div>
              ) : !isLoading && currentQuery && !error ? (
                <div className="text-center py-20 bg-slate-50 dark:bg-slate-800/30 rounded-3xl border-2 border-dashed border-slate-200 dark:border-slate-700">
                  <div className="bg-white dark:bg-slate-800 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                    <SearchX className="w-10 h-10 text-slate-400" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">No matching schema found</h3>
                  <p className="text-slate-500 dark:text-slate-400">Try rephrasing your search or using different keywords.</p>
                </div>
              ) : (
                <div className="text-center py-20">
                  <Database className="w-16 h-16 text-slate-200 dark:text-slate-700 mx-auto mb-6" />
                  <h3 className="text-xl font-medium text-slate-400 dark:text-slate-500">Enter a query above to start searching your database schema.</h3>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-12 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <Database className="w-5 h-5 text-primary-600" />
              <span className="font-bold text-slate-900 dark:text-white">SemanticDB Search</span>
            </div>
            <p className="text-slate-500 text-sm">
              &copy; {new Date().getFullYear()} Semantic Database Search. Built with React + Gemini AI.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-sm text-slate-500 hover:text-primary-600 transition-colors">Privacy</a>
              <a href="#" className="text-sm text-slate-500 hover:text-primary-600 transition-colors">Terms</a>
              <a href="#" className="text-sm text-slate-500 hover:text-primary-600 transition-colors">Documentation</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
