import React from 'react';
import type { Marketer } from '../types';

interface LinkDetailsModalProps {
    marketer: Marketer;
    onClose: () => void;
}

export const LinkDetailsModal: React.FC<LinkDetailsModalProps> = ({ marketer, onClose }) => {
    return (
        <div 
            className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
            onClick={onClose}
        >
            <div 
                className="bg-white rounded-xl w-full max-w-2xl border border-slate-200 shadow-lg transform transition-all"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="flex justify-between items-center p-6 border-b border-slate-200">
                    <h2 className="text-2xl font-bold text-slate-900">Link Details for {marketer.name}</h2>
                    <button onClick={onClose} className="text-slate-400 hover:text-slate-700 transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
                <div className="p-6 max-h-[60vh] overflow-y-auto">
                    {marketer.links.length > 0 ? (
                         <table className="w-full text-left">
                            <thead className="text-xs text-slate-500 uppercase bg-slate-100">
                                <tr>
                                    <th scope="col" className="px-6 py-3 rounded-l-lg">Referral Code</th>
                                    <th scope="col" className="px-6 py-3 text-right rounded-r-lg">Quantity</th>
                                </tr>
                            </thead>
                            <tbody>
                                {marketer.links.map((link, index) => (
                                    <tr key={index} className="border-b border-slate-200 hover:bg-slate-50">
                                        <td className="px-6 py-4 font-mono text-sm text-purple-600">{link.code}</td>
                                        <td className="px-6 py-4 font-bold text-right text-lg text-slate-900">{link.quantity}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ) : (
                        <p className="text-center text-slate-400 py-8">This marketer has no links.</p>
                    )}
                </div>
            </div>
        </div>
    );
};