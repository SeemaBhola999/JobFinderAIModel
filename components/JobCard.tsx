
import React from 'react';
import { JobPosting } from '../types';

interface JobCardProps {
  job: JobPosting;
}

export const JobCard: React.FC<JobCardProps> = ({ job }) => {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col h-full">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="text-xl font-bold text-slate-800 leading-tight">
              {job.role}
            </h3>
            {job.isMNC && (
              <span className="px-2 py-0.5 bg-blue-100 text-blue-700 text-[10px] font-bold rounded-full uppercase tracking-wider">
                MNC
              </span>
            )}
          </div>
          <p className="text-lg font-medium text-slate-600 mb-1">{job.companyName}</p>
          <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-slate-500">
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              {job.address}
            </span>
            <span className="flex items-center gap-1">
              <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {job.postTime}
            </span>
          </div>
        </div>
        <div className="text-right flex flex-col items-end gap-2">
          <span className="inline-block px-2 py-1 bg-slate-100 text-slate-600 text-[10px] font-bold rounded uppercase">
            {job.source}
          </span>
          {job.mapsUri && (
            <a 
              href={job.mapsUri} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-blue-600 text-xs font-semibold hover:underline"
            >
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              View on Map
            </a>
          )}
        </div>
      </div>

      <p className="text-slate-600 text-sm mb-6 line-clamp-2">
        {job.shortDescription}
      </p>

      <div className="flex flex-wrap items-center gap-3 border-t border-slate-100 pt-4 mt-auto">
        <a
          href={job.applyLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 text-center py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-all duration-200 text-sm shadow-sm hover:shadow"
        >
          Apply
        </a>
        <a
          href={job.postLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 text-center py-2.5 border border-slate-200 text-slate-700 hover:bg-slate-50 font-bold rounded-lg transition-all duration-200 text-sm"
        >
          Details
        </a>
      </div>
    </div>
  );
};
