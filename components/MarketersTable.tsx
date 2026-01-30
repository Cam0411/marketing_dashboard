import React, { useState, useMemo } from 'react';
import type { Marketer } from '../types';
import { LinkDetailsModal } from './LinkDetailsModal';

interface MarketersTableProps {
    marketers: Marketer[];
}

export const MarketersTable: React.FC<MarketersTableProps> = ({ marketers }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedMarketer, setSelectedMarketer] = useState<Marketer | null>(null);

    const filteredMarketers = useMemo(() => {
        if (!searchTerm) return marketers;
        const lowercasedTerm = searchTerm.toLowerCase();
        return marketers.filter(m =>
            m.name.toLowerCase().includes(lowercasedTerm) ||
            m.email.toLowerCase().includes(lowercasedTerm) ||
            m.phone.toLowerCase().includes(lowercasedTerm)
        );
    }, [marketers, searchTerm]);

    return (
        <div>
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-semibold text-slate-800">Affiliate Overview</h3>
                 <input
                    type="text"
                    placeholder="Search affiliate..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="bg-white border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-purple-500 focus:border-purple-500 block w-full sm:w-64 p-2.5"
                />
            </div>
            <div className="overflow-x-auto max-h-[70vh] overflow-y-auto">
                <table className="w-full text-sm text-left text-slate-600">
                    <thead className="text-xs text-slate-500 uppercase bg-slate-100 sticky top-0">
                        <tr>
                            <th scope="col" className="px-6 py-3 rounded-l-lg">Tên</th>
                            <th scope="col" className="px-6 py-3">Mail</th>
                            <th scope="col" className="px-6 py-3">Số điện thoại</th>
                            <th scope="col" className="px-6 py-3 rounded-r-lg">Link tiếp thị</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredMarketers.map((marketer) => (
                            <tr
                                key={marketer.name + marketer.phone}
                                className="border-b border-slate-200 hover:bg-slate-50 transition-colors cursor-pointer"
                                onClick={() => setSelectedMarketer(marketer)}
                            >
                                <th scope="row" className="px-6 py-4 font-medium text-slate-800 whitespace-nowrap">
                                    {marketer.name}
                                </th>
                                <td className="px-6 py-4">{marketer.email}</td>
                                <td className="px-6 py-4">{marketer.phone}</td>
                                <td className="px-6 py-4">
                                    <a 
                                        href={marketer.affiliateLink} 
                                        target="_blank" 
                                        rel="noopener noreferrer" 
                                        className="text-purple-600 hover:text-purple-500 hover:underline break-all"
                                    >
                                        {marketer.affiliateLink}
                                    </a>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                 {filteredMarketers.length === 0 && (
                    <div className="text-center py-8 text-slate-400">
                        No affiliates found.
                    </div>
                )}
            </div>
            {selectedMarketer && (
                <LinkDetailsModal 
                    marketer={selectedMarketer} 
                    onClose={() => setSelectedMarketer(null)} 
                />
            )}
        </div>
    );
};