import React from 'react';

interface StatCardProps {
    title: string;
    value: string;
    icon: React.ReactNode;
}

export const StatCard: React.FC<StatCardProps> = ({ title, value, icon }) => {
    return (
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm transform hover:scale-105 transition-transform duration-300">
            <div className="flex items-center space-x-4">
                <div className="bg-purple-600/10 text-purple-600 p-3 rounded-lg">
                    {icon}
                </div>
                <div>
                    <p className="text-sm font-medium text-slate-500">{title}</p>
                    <p className="text-2xl font-bold text-slate-900">{value}</p>
                </div>
            </div>
        </div>
    );
};