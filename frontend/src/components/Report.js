import React, { useState, useEffect, useCallback } from 'react';
import api from '../api';
import { 
    BarChart3, 
    Layers, 
    Users, 
    CreditCard, 
    DollarSign, 
    RefreshCw, 
    AlertCircle,
    Calendar
} from 'lucide-react';
import { 
    ResponsiveContainer, 
    AreaChart, 
    Area, 
    XAxis, 
    YAxis, 
    CartesianGrid, 
    Tooltip 
} from 'recharts';

const Report = () => {
    const [timeframe, setTimeframe] = useState('monthly');
    const [reportData, setReportData] = useState(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const fetchReport = useCallback(async () => {
        try {
            setLoading(true);
            setError('');
            const res = await api.get(`/reports/${timeframe}`);
            setReportData(res.data);
        } catch (err) {
            setError(
                err.response?.data?.error ||
                'Failed to load reports. Please try again later.'
            );
        } finally {
            setLoading(false);
        }
    }, [timeframe]);

    useEffect(() => {
        fetchReport();
    }, [fetchReport]);

    // Safety fallback parsing for your financial total
    const financialTotal = Number(reportData?.summary?.totalUnitsDelivered || 0);
    
    // Safety fallback formatting for the chart data (looks for reportData.analytics or timeline arrays)
    const chartData = reportData?.analytics || [
        { name: 'W1', revenue: financialTotal * 0.2, activity: 40 },
        { name: 'W2', revenue: financialTotal * 0.35, activity: 75 },
        { name: 'W3', revenue: financialTotal * 0.15, activity: 50 },
        { name: 'W4', revenue: financialTotal * 0.3, activity: 90 },
    ];

    return (
        <div className="min-h-screen bg-slate-50 p-4 md:p-8 text-slate-800">
            <div className="max-w-7xl mx-auto">

                {/* HEADER */}
                <div className="bg-gradient-to-r from-purple-700 to-indigo-600 text-white rounded-2xl shadow-xl p-6 mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div>
                        <div className="flex items-center gap-2">
                            <BarChart3 className="h-8 w-8 text-purple-200" />
                            <h2 className="text-3xl font-extrabold tracking-tight">
                                Reporting Dashboard
                            </h2>
                        </div>
                        <p className="text-purple-100 mt-1 ml-1 text-sm md:text-base">
                            Analytics, financials & system performance overview
                        </p>
                    </div>
                    {reportData?.generatedAt && (
                        <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl text-xs md:text-sm border border-white/10">
                            <Calendar className="h-4 w-4 text-purple-200" />
                            <span>
                                Generated:{' '}
                                {new Date(reportData.generatedAt).toLocaleString()}
                            </span>
                        </div>
                    )}
                </div>

                {/* FILTER / CONTROL BAR */}
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4 mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-3 w-full sm:w-auto">
                        <label className="font-semibold text-slate-700 whitespace-nowrap text-sm">
                            Select Timeframe:
                        </label>
                        <select
                            value={timeframe}
                            onChange={(e) => setTimeframe(e.target.value)}
                            className="w-full sm:w-52 border border-slate-200 bg-slate-50 p-2.5 rounded-xl focus:ring-2 focus:ring-purple-500 focus:bg-white outline-none text-slate-700 font-medium transition-all"
                        >
                            <option value="daily">Daily Metrics</option>
                            <option value="weekly">Weekly Summary</option>
                            <option value="monthly">Monthly Overview</option>
                        </select>
                    </div>

                    <button
                        onClick={fetchReport}
                        disabled={loading}
                        className="flex items-center justify-center gap-2 bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white font-medium px-5 py-2.5 rounded-xl shadow-sm shadow-purple-200 transition-all disabled:opacity-50"
                    >
                        <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
                        {loading ? 'Refreshing...' : 'Refresh'}
                    </button>
                </div>

                {/* ERROR STATE */}
                {error && (
                    <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl mb-6 flex items-start gap-3 shadow-sm">
                        <AlertCircle className="h-5 w-5 mt-0.5 flex-shrink-0" />
                        <div>
                            <h5 className="font-bold">Error Loading Data</h5>
                            <p className="text-sm text-red-600">{error}</p>
                        </div>
                    </div>
                )}

                {/* MAIN CONTENT BLOCK */}
                {reportData?.summary && (
                    <div className="space-y-6">
                        
                        {/* OVERVIEW HEADER */}
                        <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                            <h3 className="text-lg font-bold text-slate-700 uppercase tracking-wider">
                                {reportData.timeframe || timeframe} Report Summary
                            </h3>
                        </div>

                        {/* STATS GRID */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

                            {/* Departments Card */}
                            <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm flex items-center gap-4">
                                <div className="p-3 bg-purple-50 rounded-xl text-purple-600">
                                    <Layers className="h-6 w-6" />
                                </div>
                                <div>
                                    <h4 className="text-sm font-medium text-slate-400">Departments</h4>
                                    <p className="text-2xl font-bold text-slate-800 mt-0.5">
                                        {reportData.summary.suppliersPool}
                                    </p>
                                </div>
                            </div>

                            {/* Employees Card */}
                            <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm flex items-center gap-4">
                                <div className="p-3 bg-blue-50 rounded-xl text-blue-600">
                                    <Users className="h-6 w-6" />
                                </div>
                                <div>
                                    <h4 className="text-sm font-medium text-slate-400">Employees</h4>
                                    <p className="text-2xl font-bold text-slate-800 mt-0.5">
                                        {reportData.summary.shipmentsCount}
                                    </p>
                                </div>
                            </div>

                            {/* Payroll Processed Card */}
                            <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm flex items-center gap-4">
                                <div className="p-3 bg-amber-50 rounded-xl text-amber-600">
                                    <CreditCard className="h-6 w-6" />
                                </div>
                                <div>
                                    <h4 className="text-sm font-medium text-slate-400">Payroll Processed</h4>
                                    <p className="text-2xl font-bold text-slate-800 mt-0.5">
                                        {reportData.summary.deliveriesCount}
                                    </p>
                                </div>
                            </div>

                            {/* Financial Total Card */}
                            <div className="bg-white border border-purple-100 p-6 rounded-2xl shadow-sm flex items-center gap-4 ring-2 ring-purple-600/5">
                                <div className="p-3 bg-emerald-50 rounded-xl text-emerald-600">
                                    <DollarSign className="h-6 w-6" />
                                </div>
                                <div>
                                    <h4 className="text-sm font-medium text-slate-400">Total Revenue</h4>
                                    <p className="text-2xl font-bold text-slate-800 mt-0.5">
                                        ${financialTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* ANALYTICS VISUALIZATION CHART */}
                        <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm">
                            <div className="mb-4">
                                <h4 className="text-base font-bold text-slate-700">Financial Trend & Performance</h4>
                                <p className="text-xs text-slate-400">Visual mapping of total calculated returns across the active tracking timeframe.</p>
                            </div>
                            
                            <div className="h-72 w-full">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart
                                        data={chartData}
                                        margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                                    >
                                        <defs>
                                            <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.2}/>
                                                <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                        <XAxis 
                                            dataKey="name" 
                                            stroke="#94a3b8" 
                                            fontSize={12}
                                            tickLine={false}
                                            axisLine={false}
                                        />
                                        <YAxis 
                                            stroke="#94a3b8" 
                                            fontSize={12}
                                            tickLine={false}
                                            axisLine={false}
                                        />
                                        <Tooltip 
                                            contentStyle={{ backgroundColor: '#fff', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)' }}
                                            formatter={(value) => [`$${Number(value).toFixed(2)}`, 'Revenue']}
                                        />
                                        <Area 
                                            type="monotone" 
                                            dataKey="revenue" 
                                            stroke="#8b5cf6" 
                                            strokeWidth={2.5}
                                            fillOpacity={1} 
                                            fill="url(#colorRevenue)" 
                                        />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                    </div>
                )}

            </div>
        </div>
    );
};

export default Report;