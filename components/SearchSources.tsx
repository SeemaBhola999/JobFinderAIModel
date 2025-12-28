import React from 'react';

interface SearchSource {
    name: string;
    icon: string;
    color: string;
    url: string;
}

const jobPortals: SearchSource[] = [
    { name: 'LinkedIn', icon: '💼', color: 'bg-blue-600', url: 'linkedin.com' },
    { name: 'Indeed', icon: '🔍', color: 'bg-blue-500', url: 'indeed.com' },
    { name: 'Naukri', icon: '🇮🇳', color: 'bg-purple-600', url: 'naukri.com' },
    { name: 'Cutshort', icon: '⚡', color: 'bg-orange-500', url: 'cutshort.io' },
    { name: 'Internshala', icon: '🎓', color: 'bg-green-600', url: 'internshala.com' },
    { name: 'Glassdoor', icon: '🚪', color: 'bg-teal-600', url: 'glassdoor.com' },
    { name: 'Wellfound', icon: '🚀', color: 'bg-indigo-600', url: 'wellfound.com' },
    { name: 'Instahyre', icon: '💻', color: 'bg-pink-600', url: 'instahyre.com' },
];

export const SearchSources: React.FC = () => {
    return (
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 border border-slate-700 shadow-xl">
            <div className="flex items-center gap-3 mb-4">
                <div className="bg-blue-500 p-2 rounded-lg">
                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </div>
                <div>
                    <h3 className="text-lg font-bold text-white">Searching Across Top Portals</h3>
                    <p className="text-xs text-slate-400 font-medium">AI-powered multi-source job aggregation</p>
                </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {jobPortals.map((portal, index) => (
                    <div
                        key={portal.name}
                        className="group relative bg-slate-800/50 border border-slate-700 rounded-xl p-3 hover:bg-slate-700/50 hover:border-slate-600 transition-all cursor-pointer"
                        style={{ animationDelay: `${index * 50}ms` }}
                    >
                        <div className="flex items-center gap-2">
                            <div className={`w-8 h-8 ${portal.color} rounded-lg flex items-center justify-center text-lg shadow-lg`}>
                                {portal.icon}
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="text-sm font-bold text-white truncate">{portal.name}</div>
                                <div className="text-[10px] text-slate-400 font-medium truncate">{portal.url}</div>
                            </div>
                        </div>

                        {/* Active indicator */}
                        <div className="absolute top-2 right-2">
                            <div className="relative">
                                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                                <div className="absolute inset-0 w-2 h-2 bg-green-500 rounded-full animate-ping"></div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-4 pt-4 border-t border-slate-700">
                <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2 text-slate-400">
                        <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        <span className="font-bold">Real-time search enabled</span>
                    </div>
                   
                </div>
            </div>
        </div>
    );
};
