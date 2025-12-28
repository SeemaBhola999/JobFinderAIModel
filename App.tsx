
import React, { useState, useCallback, useEffect } from 'react';
import { SearchFilters as FiltersComponent } from './components/SearchFilters';
import { JobCard } from './components/JobCard';
import { JobTable } from './components/JobTable';
import { SearchSources } from './components/SearchSources';
import {
  JobPosting,
  SearchFilters,
  JobType,
  PostTimeFilter,
  CompanyPreference,
  GroundingSource
} from './types';
import { geminiService } from './services/geminiService';

const App: React.FC = () => {
  const [filters, setFilters] = useState<SearchFilters>({
    position: '',
    location: '',
    jobTypes: [JobType.FULL_TIME],
    postTime: PostTimeFilter.LATEST,
    companyPreference: CompanyPreference.ALL,
    technologies: [],
  });

  const [results, setResults] = useState<JobPosting[]>([]);
  const [sources, setSources] = useState<GroundingSource[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [userCoords, setUserCoords] = useState<{ latitude: number; longitude: number } | undefined>();

  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserCoords({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          });
        },
        (error) => console.warn("Location access denied", error),
        { enableHighAccuracy: true }
      );
    }
  }, []);

  const handleSearch = useCallback(async () => {
    if (!filters.position) return;

    setIsLoading(true);
    setError(null);
    setHasSearched(true);

    try {
      const { jobs, sources } = await geminiService.searchJobs(filters, userCoords);
      setResults(jobs);
      setSources(sources);
    } catch (err: any) {
      console.error(err);
      setError("Failed to fetch job postings. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  }, [filters, userCoords]);

  return (
    <div className="min-h-screen pb-20 bg-slate-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="bg-blue-600 p-2 rounded-xl shadow-lg shadow-blue-200">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
            <div>
              <h1 className="text-lg font-extrabold text-slate-900 tracking-tight leading-none">
                Job Scout <span className="text-blue-600">AI</span>
              </h1>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="text-center mb-12">
          <h2 className="text-5xl font-black text-slate-900 mb-4 tracking-tight">
            AI Career Discovery
          </h2>          <p className="text-xl text-slate-500 max-w-3xl mx-auto font-medium">
            Scout jobs across LinkedIn, Indeed, and 5+ top portals simultaneously.
          </p>
        </div>

        {/* Search & Filters */}
        <FiltersComponent
          filters={filters}
          onFilterChange={setFilters}
          onSearch={handleSearch}
          isLoading={isLoading}
        />

        {/* Search Sources Info */}
        <div className="mt-8">
          <SearchSources />
        </div>

        {/* Results Section */}
        <div className="mt-16">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-white border border-slate-200 rounded-2xl p-6 animate-pulse">
                  <div className="flex justify-between mb-4">
                    <div className="h-6 bg-slate-200 rounded w-2/3"></div>
                    <div className="h-6 bg-slate-100 rounded w-16"></div>
                  </div>
                  <div className="h-4 bg-slate-100 rounded w-1/2 mb-6"></div>
                  <div className="h-12 bg-slate-50 rounded w-full mb-6"></div>
                  <div className="flex gap-4">
                    <div className="h-10 bg-slate-200 rounded flex-1"></div>
                    <div className="h-10 bg-slate-100 rounded flex-1"></div>
                  </div>
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="bg-white border border-red-100 rounded-2xl p-10 text-center shadow-sm max-w-lg mx-auto">
              <div className="bg-red-50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">Search Error</h3>
              <p className="text-slate-600 mb-6">{error}</p>
              <button
                onClick={handleSearch}
                className="px-6 py-2 bg-slate-900 text-white font-bold rounded-lg hover:bg-slate-800 transition-all"
              >
                Retry Search
              </button>
            </div>
          ) : results.length > 0 ? (
            <>
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-black text-slate-900 flex items-center gap-2">
                  Top Matches
                  <span className="px-2 py-0.5 bg-blue-600 text-white text-[10px] rounded-md uppercase tracking-widest">
                    AI Verified
                  </span>
                </h3>
              </div>

              {/* Table View */}
              <JobTable jobs={results} />

            </>
          ) : hasSearched && (
            <div className="text-center py-32 bg-white border border-slate-200 rounded-3xl">
              <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
              <h3 className="text-2xl font-black text-slate-900">No vacancies detected.</h3>
              <p className="text-slate-500 mt-3 font-medium">Try broadening your role title or location filters.</p>
            </div>
          )}
        </div>
      </main>

      <footer className="mt-32 py-12 border-t border-slate-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
        </div>
      </footer>
    </div>
  );
};

export default App;
