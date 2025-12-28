
import React from 'react';
import { JobType, PostTimeFilter, CompanyPreference, SearchFilters as ISearchFilters } from '../types';

interface SearchFiltersProps {
  filters: ISearchFilters;
  onFilterChange: (filters: ISearchFilters) => void;
  onSearch: () => void;
  isLoading: boolean;
}

export const SearchFilters: React.FC<SearchFiltersProps> = ({
  filters,
  onFilterChange,
  onSearch,
  isLoading
}) => {
  const toggleJobType = (type: JobType) => {
    const newTypes = filters.jobTypes.includes(type)
      ? filters.jobTypes.filter(t => t !== type)
      : [...filters.jobTypes, type];
    onFilterChange({ ...filters, jobTypes: newTypes });
  };

  const toggleTechnology = (tech: string) => {
    const newTechs = filters.technologies.includes(tech)
      ? filters.technologies.filter(t => t !== tech)
      : [...filters.technologies, tech];
    onFilterChange({ ...filters, technologies: newTechs });
  };

  // Popular technologies for backend, frontend, and full-stack
  const popularTechnologies = [
    // Backend
    'PHP', 'Node.js', 'Python', 'Java', 'Ruby', '.NET', 'Go', 'Rust',
    // Frontend
    'React', 'Angular', 'Vue.js', 'JavaScript', 'TypeScript', 'Next.js',
    // Mobile
    'React Native', 'Flutter', 'Swift', 'Kotlin',
    // Database
    'MySQL', 'PostgreSQL', 'MongoDB', 'Redis',
    // DevOps
    'Docker', 'Kubernetes', 'AWS', 'Azure', 'GCP',
    // Other
    'Django', 'Laravel', 'Spring Boot', 'Express.js'
  ];

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">Job Role / Position</label>
          <div className="relative">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="e.g. Backend Developer, Full Stack Engineer"
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              value={filters.position}
              onChange={(e) => onFilterChange({ ...filters, position: e.target.value })}
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">Preferred Location</label>
          <div className="relative">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <input
              type="text"
              placeholder="e.g. Remote, Bangalore, Mumbai"
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
              value={filters.location}
              onChange={(e) => onFilterChange({ ...filters, location: e.target.value })}
            />
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <label className="text-sm font-semibold text-slate-700">Job Type</label>
        <div className="flex flex-wrap gap-2">
          {Object.values(JobType).map((type) => (
            <button
              key={type}
              onClick={() => toggleJobType(type)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${filters.jobTypes.includes(type)
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Technologies/Skills Filter */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <label className="text-sm font-semibold text-slate-700">
            Technologies / Skills
            {filters.technologies.length > 0 && (
              <span className="ml-2 px-2 py-0.5 bg-blue-100 text-blue-700 text-xs rounded-full font-bold">
                {filters.technologies.length} selected
              </span>
            )}
          </label>
          {filters.technologies.length > 0 && (
            <button
              onClick={() => onFilterChange({ ...filters, technologies: [] })}
              className="text-xs text-slate-500 hover:text-red-600 font-semibold"
            >
              Clear all
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-2 max-h-32 overflow-y-auto p-2 bg-slate-50 rounded-xl border border-slate-200">
          {popularTechnologies.map((tech) => (
            <button
              key={tech}
              onClick={() => toggleTechnology(tech)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${filters.technologies.includes(tech)
                  ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-md scale-105'
                  : 'bg-white text-slate-700 border border-slate-200 hover:border-blue-300 hover:bg-blue-50'
                }`}
            >
              {tech}
            </button>
          ))}
        </div>
        <p className="text-xs text-slate-500 italic">
          💡 Select technologies to find jobs matching your tech stack (e.g., for "Backend Developer" select PHP, Node.js, Python)
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">Post Time Filter</label>
          <select
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            value={filters.postTime}
            onChange={(e) => onFilterChange({ ...filters, postTime: e.target.value as PostTimeFilter })}
          >
            {Object.values(PostTimeFilter).map((time) => (
              <option key={time} value={time}>{time}</option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700">Company Preference</label>
          <select
            className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            value={filters.companyPreference}
            onChange={(e) => onFilterChange({ ...filters, companyPreference: e.target.value as CompanyPreference })}
          >
            {Object.values(CompanyPreference).map((pref) => (
              <option key={pref} value={pref}>{pref}</option>
            ))}
          </select>
        </div>
      </div>

      <button
        onClick={onSearch}
        disabled={isLoading || !filters.position}
        className={`w-full py-4 rounded-xl text-white font-bold text-lg shadow-lg flex items-center justify-center gap-2 transition-all ${isLoading || !filters.position
            ? 'bg-slate-400 cursor-not-allowed'
            : 'bg-blue-600 hover:bg-blue-700 active:scale-[0.98]'
          }`}
      >
        {isLoading ? (
          <>
            <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Finding Jobs...
          </>
        ) : (
          <>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            Search Job Opportunities
          </>
        )}
      </button>
    </div>
  );
};
