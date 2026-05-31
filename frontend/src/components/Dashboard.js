import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Database, 
  Users, 
  CreditCard, 
  BarChart3, 
  UserPlus, 
  Building2, 
  DollarSign, 
  TrendingUp,
  Loader2,
  CheckCircle,
  XCircle
} from 'lucide-react';
import api from '../api';

const Dashboard = ({ user }) => {
    const [dbStatus, setDbStatus] = useState({
        checking: true,
        connected: false
    });

    useEffect(() => {
        api.get('/db-status')
            .then(res =>
                setDbStatus({
                    checking: false,
                    connected: res.data.status === 'connected'
                })
            )
            .catch(() =>
                setDbStatus({
                    checking: false,
                    connected: false
                })
            );
    }, []);

    return (
        <div className="min-h-screen bg-slate-50/50 p-4 sm:p-6 lg:p-8 text-slate-800 antialiased">
            <div className="max-w-7xl mx-auto space-y-8">
                
                {/* Welcome / Hero Banner */}
                <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600 rounded-2xl shadow-xl shadow-blue-900/10 p-6 sm:p-8 text-white relative overflow-hidden">
                    {/* Ambient visual overlay decoration */}
                    <div className="absolute -right-16 -top-16 w-64 h-64 bg-white/10 rounded-full mix-blend-overlay filter blur-2xl pointer-events-none" />
                    <div className="absolute right-12 -bottom-24 w-80 h-80 bg-blue-500/20 rounded-full mix-blend-multiply filter blur-3xl pointer-events-none" />
                    
                    <div className="flex items-center gap-4 relative z-10">
                        <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center text-white shrink-0">
                            <LayoutDashboard className="w-6 h-6" />
                        </div>
                        <div>
                            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                                Welcome Back, {user?.username || 'Administrator'}
                            </h2>
                            <p className="mt-1 text-sm sm:text-base text-blue-100/90 font-medium">
                                Enterprise Payroll Management System (EPMS) Control Center
                            </p>
                        </div>
                    </div>
                </div>

                {/* Metrics Matrix Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">

                    {/* Database Telemetry Status Card */}
                    <div className="bg-white border border-slate-200/80 rounded-2xl shadow-sm p-5 sm:p-6 flex flex-col justify-between transition-all hover:shadow-md">
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-semibold tracking-wide uppercase text-slate-400">
                                System Core
                            </span>
                            <div className={`p-2 rounded-xl ${dbStatus.checking ? 'bg-amber-50 text-amber-600' : dbStatus.connected ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>
                                <Database className="w-5 h-5" />
                            </div>
                        </div>
                        <div className="mt-4">
                            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                                Database Status
                            </h4>
                            <div className="mt-1.5">
                                {dbStatus.checking ? (
                                    <div className="flex items-center gap-2 text-amber-600 font-semibold text-sm">
                                        <Loader2 className="w-4 h-4 animate-spin" />
                                        <span>Checking Link...</span>
                                    </div>
                                ) : dbStatus.connected ? (
                                    <div className="flex items-center gap-1.5 text-emerald-600 font-bold text-base tracking-wide">
                                        <CheckCircle className="w-4 h-4" />
                                        <span>ONLINE</span>
                                    </div>
                                ) : (
                                    <div className="flex items-center gap-1.5 text-rose-600 font-bold text-base tracking-wide">
                                        <XCircle className="w-4 h-4" />
                                        <span>OFFLINE</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Employees Card */}
                    <div className="bg-white border border-slate-200/80 rounded-2xl shadow-sm p-5 sm:p-6 flex flex-col justify-between transition-all hover:shadow-md">
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-semibold tracking-wide uppercase text-slate-400">
                                Human Capital
                            </span>
                            <div className="p-2 rounded-xl bg-blue-50 text-blue-600">
                                <Users className="w-5 h-5" />
                            </div>
                        </div>
                        <div className="mt-4">
                            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                                Workforce Directory
                            </span>
                            <Link to="/employees" className="inline-block mt-1 font-bold text-slate-900 hover:text-blue-600 transition-colors group text-lg">
                                Manage Employees <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                            </Link>
                        </div>
                    </div>

                    {/* Payroll Processing Card */}
                    <div className="bg-white border border-slate-200/80 rounded-2xl shadow-sm p-5 sm:p-6 flex flex-col justify-between transition-all hover:shadow-md">
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-semibold tracking-wide uppercase text-slate-400">
                                Finance Ledger
                            </span>
                            <div className="p-2 rounded-xl bg-indigo-50 text-indigo-600">
                                <CreditCard className="w-5 h-5" />
                            </div>
                        </div>
                        <div className="mt-4">
                            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                                Compensation Engine
                            </span>
                            <Link to="/salaries" className="inline-block mt-1 font-bold text-slate-900 hover:text-indigo-600 transition-colors group text-lg">
                                Salary Processing <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                            </Link>
                        </div>
                    </div>

                    {/* Reports Card */}
                    <div className="bg-white border border-slate-200/80 rounded-2xl shadow-sm p-5 sm:p-6 flex flex-col justify-between transition-all hover:shadow-md">
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-semibold tracking-wide uppercase text-slate-400">
                                Business Intelligence
                            </span>
                            <div className="p-2 rounded-xl bg-slate-100 text-slate-700">
                                <BarChart3 className="w-5 h-5" />
                            </div>
                        </div>
                        <div className="mt-4">
                            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block">
                                Data Analytics
                            </span>
                            <Link to="/reports" className="inline-block mt-1 font-bold text-slate-900 hover:text-slate-600 transition-colors group text-lg">
                                Audit & Insights <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Quick Actions Panel */}
                <div className="bg-white border border-slate-200/80 rounded-2xl shadow-sm p-6 sm:p-8">
                    <h3 className="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-blue-600" />
                        Operational Workflows
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        <Link
                            to="/employees"
                            className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold py-3 px-4 rounded-xl transition duration-150 shadow-sm shadow-blue-500/10 text-sm"
                        >
                            <UserPlus className="w-4 h-4" />
                            <span>Add Employee</span>
                        </Link>

                        <Link
                            to="/departments"
                            className="flex items-center justify-center gap-2 bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold py-3 px-4 rounded-xl transition duration-150 text-sm shadow-sm"
                        >
                            <Building2 className="w-4 h-4 text-slate-500" />
                            <span>Departments</span>
                        </Link>

                        <Link
                            to="/salaries"
                            className="flex items-center justify-center gap-2 bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold py-3 px-4 rounded-xl transition duration-150 text-sm shadow-sm"
                        >
                            <DollarSign className="w-4 h-4 text-slate-500" />
                            <span>Process Payroll</span>
                        </Link>

                        <Link
                            to="/reports"
                            className="flex items-center justify-center gap-2 bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold py-3 px-4 rounded-xl transition duration-150 text-sm shadow-sm"
                        >
                            <BarChart3 className="w-4 h-4 text-slate-500" />
                            <span>View Reports</span>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;