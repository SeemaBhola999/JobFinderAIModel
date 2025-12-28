import React, { useState } from 'react';
import { JobPosting } from '../types';

interface JobTableProps {
    jobs: JobPosting[];
}

export const JobTable: React.FC<JobTableProps> = ({ jobs }) => {
    const [sortField, setSortField] = useState<keyof JobPosting>('postTime');
    const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');

    const handleSort = (field: keyof JobPosting) => {
        if (sortField === field) {
            setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
        } else {
            setSortField(field);
            setSortDirection('asc');
        }
    };

    const sortedJobs = [...jobs].sort((a, b) => {
        const aVal = a[sortField];
        const bVal = b[sortField];

        if (aVal === undefined || bVal === undefined) return 0;

        if (typeof aVal === 'string' && typeof bVal === 'string') {
            return sortDirection === 'asc'
                ? aVal.localeCompare(bVal)
                : bVal.localeCompare(aVal);
        }

        if (typeof aVal === 'boolean' && typeof bVal === 'boolean') {
            return sortDirection === 'asc'
                ? (aVal === bVal ? 0 : aVal ? 1 : -1)
                : (aVal === bVal ? 0 : bVal ? 1 : -1);
        }

        return 0;
    });

    const SortIcon = ({ field }: { field: keyof JobPosting }) => {
        if (sortField !== field) {
            return (
                <svg className="w-4 h-4 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                </svg>
            );
        }
        return sortDirection === 'asc' ? (
            <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 15l7-7 7 7" />
            </svg>
        ) : (
            <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
            </svg>
        );
    };

    return (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead className="bg-gradient-to-r from-slate-50 to-slate-100 border-b border-slate-200">
                        <tr>
                            <th
                                onClick={() => handleSort('companyName')}
                                className="px-6 py-4 text-left text-xs font-black text-slate-700 uppercase tracking-wider cursor-pointer hover:bg-slate-200 transition-colors"
                            >
                                <div className="flex items-center gap-2">
                                    Company
                                    <SortIcon field="companyName" />
                                </div>
                            </th>
                            <th
                                onClick={() => handleSort('role')}
                                className="px-6 py-4 text-left text-xs font-black text-slate-700 uppercase tracking-wider cursor-pointer hover:bg-slate-200 transition-colors"
                            >
                                <div className="flex items-center gap-2">
                                    Role
                                    <SortIcon field="role" />
                                </div>
                            </th>
                            <th
                                onClick={() => handleSort('jobType')}
                                className="px-6 py-4 text-left text-xs font-black text-slate-700 uppercase tracking-wider cursor-pointer hover:bg-slate-200 transition-colors"
                            >
                                <div className="flex items-center gap-2">
                                    Type
                                    <SortIcon field="jobType" />
                                </div>
                            </th>
                            <th
                                onClick={() => handleSort('address')}
                                className="px-6 py-4 text-left text-xs font-black text-slate-700 uppercase tracking-wider cursor-pointer hover:bg-slate-200 transition-colors"
                            >
                                <div className="flex items-center gap-2">
                                    Location
                                    <SortIcon field="address" />
                                </div>
                            </th>
                            <th
                                onClick={() => handleSort('companyType')}
                                className="px-6 py-4 text-left text-xs font-black text-slate-700 uppercase tracking-wider cursor-pointer hover:bg-slate-200 transition-colors"
                            >
                                <div className="flex items-center gap-2">
                                    Company Type
                                    <SortIcon field="companyType" />
                                </div>
                            </th>
                            <th
                                onClick={() => handleSort('postTime')}
                                className="px-6 py-4 text-left text-xs font-black text-slate-700 uppercase tracking-wider cursor-pointer hover:bg-slate-200 transition-colors"
                            >
                                <div className="flex items-center gap-2">
                                    Posted
                                    <SortIcon field="postTime" />
                                </div>
                            </th>
                            <th
                                onClick={() => handleSort('source')}
                                className="px-6 py-4 text-left text-xs font-black text-slate-700 uppercase tracking-wider cursor-pointer hover:bg-slate-200 transition-colors"
                            >
                                <div className="flex items-center gap-2">
                                    Source
                                    <SortIcon field="source" />
                                </div>
                            </th>
                            <th
                                onClick={() => handleSort('technologies')}
                                className="px-6 py-4 text-left text-xs font-black text-slate-700 uppercase tracking-wider cursor-pointer hover:bg-slate-200 transition-colors"
                            >
                                <div className="flex items-center gap-2">
                                    Tech Stack
                                    <SortIcon field="technologies" />
                                </div>
                            </th>
                            <th className="px-6 py-4 text-left text-xs font-black text-slate-700 uppercase tracking-wider">
                                Actions
                            </th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                        {sortedJobs.map((job, index) => (
                            <tr
                                key={`${job.companyName}-${index}`}
                                className="hover:bg-slate-50 transition-colors group"
                            >
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center text-white font-bold text-sm shadow-md">
                                            {job.companyName.charAt(0).toUpperCase()}
                                        </div>
                                        <div>
                                            <div className="font-bold text-slate-900 text-sm">{job.companyName}</div>
                                            {job.isMNC && (
                                                <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-bold bg-purple-100 text-purple-700 uppercase tracking-wider mt-1">
                                                    MNC
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="text-sm font-semibold text-slate-900">{job.role}</div>
                                    {job.shortDescription && (
                                        <div className="text-xs text-slate-500 mt-1 line-clamp-2 max-w-xs">
                                            {job.shortDescription}
                                        </div>
                                    )}
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${job.jobType.toLowerCase().includes('remote')
                                        ? 'bg-green-100 text-green-700'
                                        : job.jobType.toLowerCase().includes('full')
                                            ? 'bg-blue-100 text-blue-700'
                                            : job.jobType.toLowerCase().includes('part')
                                                ? 'bg-yellow-100 text-yellow-700'
                                                : 'bg-slate-100 text-slate-700'
                                        }`}>
                                        {job.jobType}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-start gap-2">
                                        <svg className="w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                        <div className="text-sm text-slate-600 max-w-xs">
                                            {job.address}
                                            {job.mapsUri && (
                                                <a
                                                    href={job.mapsUri}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="block text-xs text-blue-600 hover:text-blue-700 font-semibold mt-1"
                                                >
                                                    View on Maps →
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    {job.companyType && (
                                        <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-bold ${job.companyType.toLowerCase().includes('product')
                                            ? 'bg-indigo-100 text-indigo-700'
                                            : 'bg-orange-100 text-orange-700'
                                            }`}>
                                            {job.companyType}
                                        </span>
                                    )}
                                </td>
                                <td className="px-6 py-4">
                                    <div className="text-sm text-slate-600 font-medium">{job.postTime}</div>
                                    {job.postedDate && (
                                        <div className="text-xs text-slate-400 mt-1">
                                            {new Date(job.postedDate).toLocaleDateString()}
                                        </div>
                                    )}
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                        <span className="text-xs font-bold text-slate-600 uppercase tracking-wide">
                                            {job.source}
                                        </span>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex flex-wrap gap-1 max-w-[200px]">
                                        {job.technologies?.slice(0, 4).map((tech, idx) => (
                                            <span
                                                key={idx}
                                                className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 text-[10px] font-bold border border-blue-100"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                        {job.technologies && job.technologies.length > 4 && (
                                            <span className="px-2 py-0.5 rounded-md bg-slate-50 text-slate-500 text-[10px] font-bold border border-slate-100">
                                                +{job.technologies.length - 4}
                                            </span>
                                        )}
                                        {(!job.technologies || job.technologies.length === 0) && (
                                            <span className="text-xs text-slate-400 italic">Not specified</span>
                                        )}
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2">
                                        <a
                                            href={job.applyLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-600 text-white text-xs font-bold rounded-lg hover:bg-blue-700 transition-all shadow-sm hover:shadow-md"
                                        >
                                            Apply
                                            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                            </svg>
                                        </a>
                                        {job.postLink && job.postLink !== job.applyLink && (
                                            <a
                                                href={job.postLink}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center justify-center w-9 h-9 bg-slate-100 text-slate-600 rounded-lg hover:bg-slate-200 transition-all"
                                                title="View Job Post"
                                            >
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                                </svg>
                                            </a>
                                        )}
                                    </div>
                                    {(job.email || job.contactNumber) && (
                                        <div className="mt-2 text-xs text-slate-500 space-y-1">
                                            {job.email && (
                                                <div className="flex items-center gap-1">
                                                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                                    </svg>
                                                    <a href={`mailto:${job.email}`} className="hover:text-blue-600 truncate max-w-[150px]">
                                                        {job.email}
                                                    </a>
                                                </div>
                                            )}
                                            {job.contactNumber && (
                                                <div className="flex items-center gap-1">
                                                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                                    </svg>
                                                    <a href={`tel:${job.contactNumber}`} className="hover:text-blue-600">
                                                        {job.contactNumber}
                                                    </a>
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Table Footer with Stats */}
            <div className="bg-slate-50 border-t border-slate-200 px-6 py-4">
                <div className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                            <span className="text-slate-600 font-medium">
                                <span className="font-bold text-slate-900">{jobs.length}</span> Jobs Found
                            </span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                            <span className="text-slate-600 font-medium">
                                <span className="font-bold text-slate-900">{jobs.filter(j => j.isMNC).length}</span> MNC
                            </span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                            <span className="text-slate-600 font-medium">
                                <span className="font-bold text-slate-900">{jobs.filter(j => j.jobType.toLowerCase().includes('remote')).length}</span> Remote
                            </span>
                        </div>
                    </div>
                    <div className="text-xs text-slate-400 font-bold uppercase tracking-wider">
                        Sorted by: {sortField} ({sortDirection})
                    </div>
                </div>
            </div>
        </div>
    );
};
