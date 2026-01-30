import React, { useState, useEffect, useMemo } from 'react';
import { fetchMarketerData } from './services/api';
import type { Marketer } from './types';
import { StatCard } from './components/StatCard';
import { MarketersTable } from './components/MarketersTable';
import { UsersIcon } from './components/icons/UsersIcon';
import { PackageIcon } from './components/icons/PackageIcon';

const App: React.FC = () => {
    const [data, setData] = useState<Marketer[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const loadData = async () => {
            try {
                setLoading(true);
                const result = await fetchMarketerData();
                setData(result);
                setError(null);
            } catch (err) {
                const errorMessage = err instanceof Error ? err.message : String(err);
                let detailedError = `Failed to fetch data: ${errorMessage}.`;

                if (errorMessage.toLowerCase().includes('failed') || errorMessage.includes('All data sources failed')) {
                    detailedError = "Could not connect to the data source. This is a common issue when the data source (a Google Sheet) doesn't allow direct access from web apps. To work around this, the app uses free intermediary services (CORS proxies), which can be unreliable. The best long-term solution is to configure the Google App Script to allow direct access. For now, please check your internet connection and try refreshing the page. The issue may be temporary.";
                }
                setError(detailedError);
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, []);

    const stats = useMemo(() => {
        if (!Array.isArray(data)) return { totalMarketers: 0, totalQuantity: 0 };
        const totalMarketers = data.length;
        const totalQuantity = data.reduce((total, marketer) => {
            const marketerQuantity = marketer.links.reduce((sum, link) => sum + link.quantity, 0);
            return total + marketerQuantity;
        }, 0);
        return { totalMarketers, totalQuantity };
    }, [data]);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-slate-50">
                <div className="flex flex-col items-center">
                    <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-purple-500"></div>
                    <p className="mt-4 text-lg text-slate-600">Loading Dashboard...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-slate-50 p-4">
                 <div className="bg-white border border-red-300 rounded-lg p-8 max-w-2xl text-center shadow-md">
                    <h2 className="text-2xl font-bold text-red-600 mb-4">An Error Occurred</h2>
                    <p className="text-slate-600">{error}</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 text-slate-800 p-4 sm:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto">
                <header className="mb-8">
                    <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Affiliate Dashboard</h1>
                    <p className="text-slate-500 mt-1">Theo dõi thông tin các nhà tiếp thị liên kết.</p>
                </header>

                <main>
                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                        <StatCard title="Total Affiliates" value={stats.totalMarketers.toString()} icon={<UsersIcon />} />
                        <StatCard title="Total Quantity" value={stats.totalQuantity.toLocaleString()} icon={<PackageIcon />} />
                    </div>

                    {/* Main Content Area */}
                    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                       <MarketersTable marketers={data} />
                    </div>
                </main>

                <footer className="text-center text-slate-400 mt-12">
                    <p>Dashboard &copy; {new Date().getFullYear()}</p>
                </footer>
            </div>
        </div>
    );
};

export default App;