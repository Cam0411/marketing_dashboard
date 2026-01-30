import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import type { Marketer } from '../types';

interface MarketerChartProps {
    data: Marketer[];
}

const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff8042', '#0088FE', '#00C49F', '#FFBB28'];

export const MarketerChart: React.FC<MarketerChartProps> = ({ data }) => {
    const chartData = useMemo(() => {
        return data.map(marketer => ({
            name: marketer.name,
            quantity: marketer.links.reduce((sum, link) => sum + link.quantity, 0),
        })).sort((a, b) => b.quantity - a.quantity);
    }, [data]);

    if (chartData.length === 0) {
        return <div className="flex items-center justify-center h-full text-slate-400">No data available for chart.</div>;
    }

    return (
        <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
                <BarChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="name" stroke="#64748b" tick={{ fontSize: 12 }} />
                    <YAxis stroke="#64748b" />
                    <Tooltip
                        contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #e2e8f0' }}
                        labelStyle={{ color: '#1e293b' }}
                        itemStyle={{ color: '#64748b' }}
                    />
                    <Bar dataKey="quantity">
                         {chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};