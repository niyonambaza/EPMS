import React, { useState, useEffect } from 'react';
import api from '../api';
import { 
    Coins, 
    User, 
    Calendar, 
    DollarSign, 
    Percent, 
    PlusCircle, 
    Edit2, 
    Trash2, 
    XCircle, 
    AlertCircle,
    Briefcase
} from 'lucide-react';

const Salary = () => {
    const [salaries, setSalaries] = useState([]);
    const [employees, setEmployees] = useState([]);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const [form, setForm] = useState({
        employeeNumber: '',
        monthOfPayment: '',
        grossSalary: '',
        totalDeduction: ''
    });

    const fetchData = async () => {
        try {
            setLoading(true);
            setError('');
            const salRes = await api.get('/salaries');
            const empRes = await api.get('/employees');
            setSalaries(salRes.data);
            setEmployees(empRes.data);
        } catch {
            setError('Failed to load salary and payroll data registries.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            setError('');
            if (editingId) {
                await api.put(`/salaries/${editingId}`, form);
                setEditingId(null);
            } else {
                await api.post('/salaries', form);
            }

            setForm({
                employeeNumber: '',
                monthOfPayment: '',
                grossSalary: '',
                totalDeduction: ''
            });

            fetchData();
        } catch {
            setError('Failed to save financial entry configuration.');
        }
    };

    const handleEdit = (sal) => {
        setEditingId(sal.salaryId);
        setForm({
            employeeNumber: sal.employeeNumber,
            monthOfPayment: sal.monthOfPayment,
            grossSalary: sal.grossSalary,
            totalDeduction: sal.totalDeduction
        });
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to permanently delete this payroll record?')) {
            try {
                setError('');
                await api.delete(`/salaries/${id}`);
                fetchData();
            } catch {
                setError('Delete operation rejected by backend API safety rules.');
            }
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 p-4 md:p-8 text-slate-800">
            <div className="max-w-7xl mx-auto space-y-6">

                {/* HEADER */}
                <div className="bg-gradient-to-r from-purple-700 to-indigo-600 text-white rounded-2xl p-6 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <div className="bg-white/10 p-3 rounded-xl backdrop-blur-md">
                            <Coins className="h-8 w-8 text-purple-200" />
                        </div>
                        <div>
                            <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">Salary Management</h2>
                            <p className="text-purple-100 text-sm mt-0.5">Payroll processing, corporate tax logs, and worker distribution registries.</p>
                        </div>
                    </div>
                </div>

                {/* ERROR BOX */}
                {error && (
                    <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl flex items-start gap-3 shadow-sm">
                        <AlertCircle className="h-5 w-5 mt-0.5 flex-shrink-0" />
                        <div>
                            <h5 className="font-bold">System Warning</h5>
                            <p className="text-sm text-red-600">{error}</p>
                        </div>
                    </div>
                )}

                {/* MAIN SPLIT LAYOUT WRAPPER */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    
                    {/* LEFT SIDE: POST METHOD (FORM) */}
                    <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden sticky top-6">
                        <div className="border-b border-slate-100 bg-slate-50/70 p-4 px-6 flex items-center gap-2">
                            <PlusCircle className="h-5 w-5 text-purple-600" />
                            <h3 className="font-bold text-slate-700">
                                {editingId ? 'Modify Active Payroll Profile' : 'Post New Distribution Record'}
                            </h3>
                        </div>

                        <form className="p-6 space-y-4" onSubmit={handleSubmit}>
                            {/* Employee Designation */}
                            <div className="flex flex-col gap-1.5">
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                                    <User className="h-3.5 w-3.5" /> Employee Designation
                                </label>
                                <select
                                    name="employeeNumber"
                                    value={form.employeeNumber}
                                    onChange={handleChange}
                                    disabled={!!editingId}
                                    required
                                    className="w-full border border-slate-200 bg-slate-50/50 p-3 rounded-xl focus:ring-2 focus:ring-purple-500 focus:bg-white outline-none font-medium text-slate-700 transition-all disabled:opacity-60 disabled:bg-slate-100"
                                >
                                    <option value="">Select Target Employee</option>
                                    {employees.map((e) => (
                                        <option key={e.employeeNumber} value={e.employeeNumber}>
                                            {e.firstName} {e.lastName} ({e.employeeNumber})
                                        </option>
                                    ))}
                                </select>
                            </div>

                            {/* Month of Payment */}
                            <div className="flex flex-col gap-1.5">
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                                    <Calendar className="h-3.5 w-3.5" /> Month of Payment
                                </label>
                                <input
                                    className="w-full border border-slate-200 bg-slate-50/50 p-3 rounded-xl focus:ring-2 focus:ring-purple-500 focus:bg-white outline-none font-medium text-slate-700 transition-all"
                                    type="text"
                                    name="monthOfPayment"
                                    placeholder="e.g., October 2026"
                                    value={form.monthOfPayment}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            {/* Gross Valuation */}
                            <div className="flex flex-col gap-1.5">
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                                    <DollarSign className="h-3.5 w-3.5" /> Gross Valuation
                                </label>
                                <input
                                    className="w-full border border-slate-200 bg-slate-50/50 p-3 rounded-xl focus:ring-2 focus:ring-purple-500 focus:bg-white outline-none font-medium text-slate-700 transition-all"
                                    type="number"
                                    step="0.01"
                                    name="grossSalary"
                                    placeholder="0.00"
                                    value={form.grossSalary}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            {/* Deductions */}
                            <div className="flex flex-col gap-1.5">
                                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                                    <Percent className="h-3.5 w-3.5" /> Deductions
                                </label>
                                <input
                                    className="w-full border border-slate-200 bg-slate-50/50 p-3 rounded-xl focus:ring-2 focus:ring-purple-500 focus:bg-white outline-none font-medium text-slate-700 transition-all"
                                    type="number"
                                    step="0.01"
                                    name="totalDeduction"
                                    placeholder="0.00"
                                    value={form.totalDeduction}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            {/* Action Buttons */}
                            <div className="flex flex-wrap gap-2 pt-2">
                                <button
                                    type="submit"
                                    className="flex-1 bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white font-semibold p-3 rounded-xl shadow-md transition-all whitespace-nowrap"
                                >
                                    {editingId ? 'Apply Update' : 'Commit Entry'}
                                </button>

                                {editingId && (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setEditingId(null);
                                            setForm({ employeeNumber: '', monthOfPayment: '', grossSalary: '', totalDeduction: '' });
                                        }}
                                        className="bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold px-4 py-3 rounded-xl transition-all flex items-center justify-center gap-1"
                                    >
                                        <XCircle className="h-4 w-4" /> Abort
                                    </button>
                                )}
                            </div>
                        </form>
                    </div>

                    {/* RIGHT SIDE: GET METHOD (LEDGER VIEWER) */}
                    <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
                        <div className="bg-slate-900 text-white px-6 py-4 flex justify-between items-center">
                            <div className="flex items-center gap-2">
                                <Briefcase className="h-5 w-5 text-slate-400" />
                                <h3 className="font-bold tracking-wide">Historical Payroll Records</h3>
                            </div>
                            <span className="bg-slate-800 text-slate-300 text-xs font-mono font-bold px-2.5 py-1 rounded-md">
                                Entries: {salaries.length}
                            </span>
                        </div>

                        {/* Desktop Screen View Table */}
                        <div className="hidden xl:block overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="border-b border-slate-200 bg-slate-50 text-slate-400 text-xs uppercase font-bold tracking-wider">
                                        <th className="p-3 pl-4">Personnel Identity</th>
                                        <th className="p-3">Month</th>
                                        <th className="p-3">Gross</th>
                                        <th className="p-3">Deduction</th>
                                        <th className="p-3 text-center pr-4">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 text-xs font-medium text-slate-700">
                                    {salaries.length === 0 ? (
                                        <tr>
                                            <td colSpan="5" className="text-center py-8 text-slate-400 font-normal">
                                                No records found.
                                            </td>
                                        </tr>
                                    ) : (
                                        salaries.map((s) => (
                                            <tr key={s.salaryId} className="hover:bg-slate-50/80 transition-colors">
                                                <td className="p-3 pl-4">
                                                    <div className="flex items-center gap-2">
                                                        <div className="h-7 w-7 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center text-[10px] font-black shrink-0">
                                                            {s.firstName?.[0]}{s.lastName?.[0]}
                                                        </div>
                                                        <div className="truncate max-w-[120px]">
                                                            <p className="font-bold text-slate-900 truncate">{s.firstName} {s.lastName}</p>
                                                            <p className="text-[10px] text-slate-400">#{s.employeeNumber}</p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="p-3 text-slate-500 whitespace-nowrap">{s.monthOfPayment}</td>
                                                <td className="p-3 text-emerald-600 font-bold">${Number(s.grossSalary).toFixed(2)}</td>
                                                <td className="p-3 text-rose-500 font-bold">-${Number(s.totalDeduction).toFixed(2)}</td>
                                                <td className="p-3 text-center pr-4">
                                                    <div className="flex items-center justify-center gap-1">
                                                        <button onClick={() => handleEdit(s)} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-md transition-all">
                                                            <Edit2 className="h-3.5 w-3.5" />
                                                        </button>
                                                        <button onClick={() => handleDelete(s.salaryId)} className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-md transition-all">
                                                            <Trash2 className="h-3.5 w-3.5" />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>

                        {/* Mobile and Standard Notebook (Tablet) view layout */}
                        <div className="block xl:hidden divide-y divide-slate-100 bg-slate-50/50">
                            {salaries.length === 0 ? (
                                <div className="text-center py-12 text-slate-400 text-sm">No processing records discovered.</div>
                            ) : (
                                salaries.map((s) => (
                                    <div key={s.salaryId} className="p-4 bg-white m-2.5 rounded-xl border border-slate-150 shadow-sm space-y-3">
                                        <div className="flex justify-between items-center">
                                            <div className="flex items-center gap-2">
                                                <div className="h-7 w-7 rounded-full bg-purple-50 text-purple-600 flex items-center justify-center text-xs font-black">
                                                    {s.firstName?.[0]}{s.lastName?.[0]}
                                                </div>
                                                <span className="font-mono text-xs bg-purple-50 text-purple-700 px-2 py-0.5 rounded font-bold">#{s.salaryId}</span>
                                            </div>
                                            <div className="flex gap-1">
                                                <button onClick={() => handleEdit(s)} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg"><Edit2 className="h-3.5 w-3.5" /></button>
                                                <button onClick={() => handleDelete(s.salaryId)} className="p-1.5 text-rose-600 hover:bg-rose-50 rounded-lg"><Trash2 className="h-3.5 w-3.5" /></button>
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-2 gap-2 text-xs">
                                            <div>
                                                <p className="text-slate-400 font-bold uppercase text-[9px]">Employee</p>
                                                <p className="font-bold text-slate-900 truncate">{s.firstName} {s.lastName}</p>
                                            </div>
                                            <div>
                                                <p className="text-slate-400 font-bold uppercase text-[9px]">Month</p>
                                                <p className="font-medium text-slate-600 truncate">{s.monthOfPayment}</p>
                                            </div>
                                            <div>
                                                <p className="text-slate-400 font-bold uppercase text-[9px]">Gross</p>
                                                <p className="font-bold text-emerald-600">${Number(s.grossSalary).toFixed(2)}</p>
                                            </div>
                                            <div>
                                                <p className="text-slate-400 font-bold uppercase text-[9px]">Deductions</p>
                                                <p className="font-bold text-rose-500">-${Number(s.totalDeduction).toFixed(2)}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                    </div>
                </div>

            </div>
        </div>
    );
};

export default Salary;