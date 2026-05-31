import React, { useState, useEffect } from 'react';
import { 
  Users, 
  UserPlus, 
  Edit3, 
  Trash2, 
  X, 
  Check, 
  AlertCircle, 
  ShieldCheck,
  Briefcase,
  Phone,
  MapPin,
  Calendar,
  Layers,
  Contact2,
  CheckCircle2
} from 'lucide-react';
import api from '../api';

const Employee = () => {
    const [employees, setEmployees] = useState([]);
    const [departments, setDepartments] = useState([]);
    const [error, setError] = useState('');
    const [isEditing, setIsEditing] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const [form, setForm] = useState({
        employeeNumber: '',
        firstName: '',
        lastName: '',
        address: '',
        position: '',
        telephone: '',
        gender: 'Male',
        hiredDate: '',
        departmentCode: ''
    });

    const fetchData = async () => {
        try {
            const [empRes, deptRes] = await Promise.all([
                api.get('/employees'),
                api.get('/departments')
            ]);
            setEmployees(empRes.data);
            setDepartments(deptRes.data);
        } catch (err) {
            setError('Data infrastructure linking initialization error.');
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);
        try {
            if (isEditing) {
                await api.put(`/employees/${form.employeeNumber}`, form);
                setIsEditing(false);
            } else {
                await api.post('/employees', form);
            }

            clearForm();
            fetchData();
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to process employee record transaction.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleEdit = (emp) => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        setIsEditing(true);
        const dateFormatted = emp.hiredDate ? emp.hiredDate.substring(0, 10) : '';
        setForm({ ...emp, hiredDate: dateFormatted });
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to permanently erase this employee record?')) {
            try {
                await api.delete(`/employees/${id}`);
                if (form.employeeNumber === id) clearForm();
                fetchData();
            } catch {
                setError('Purge operation structural failure.');
            }
        }
    };

    const clearForm = () => {
        setIsEditing(false);
        setForm({
            employeeNumber: '',
            firstName: '',
            lastName: '',
            address: '',
            position: '',
            telephone: '',
            gender: 'Male',
            hiredDate: '',
            departmentCode: ''
        });
    };

    return (
        <div className="p-4 sm:p-6 lg:p-8 bg-slate-50 min-h-screen text-slate-800 antialiased">
            <div className="max-w-7xl mx-auto space-y-6">
                
                {/* Header Block - Light Mode Clean White with Subdued Blue Glow */}
                <div className="bg-gradient-to-r from-blue-700 via-blue-600 to-indigo-600 rounded-2xl shadow-xl shadow-blue-900/10 p-6 sm:p-8 text-white relative overflow-hidden">
                    <div className="absolute -top-12 -right-12 w-48 h-48 bg-blue-500/5 rounded-full filter blur-2xl pointer-events-none" />
                    <div className="absolute -bottom-12 -left-12 w-48 h-48 bg-emerald-500/5 rounded-full filter blur-2xl pointer-events-none" />
                    
                    <div className="flex items-center gap-4 relative z-10">
                        <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-600/20 shrink-0">
                            <Users className="w-6 h-6" />
                        </div>
                        <div>
                            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                                Employee Register
                            </h2>
                            <p className="text-sm text-white mt-0.5">
                                Supervise personnel accounts, department tasks, and corporate structural hierarchies.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Error Banner */}
                {error && (
                    <div className="bg-rose-50 border border-rose-200 text-rose-900 p-4 rounded-xl text-sm flex items-start gap-3 shadow-sm">
                        <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                        <div className="font-medium">{error}</div>
                    </div>
                )}

                {/* Main Control Interface Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                    
                    {/* Input Control Form Card Panel */}
                    <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-6 lg:sticky lg:top-6">
                        <h3 className="text-xs font-bold tracking-wide uppercase mb-4 flex items-center gap-2">
                            {isEditing ? (
                                <span className="text-amber-600 flex items-center gap-2">
                                    <Edit3 className="w-4 h-4" /> Edit Profile Identity
                                </span>
                            ) : (
                                <span className="text-emerald-600 flex items-center gap-2">
                                    <UserPlus className="w-4 h-4" /> Onboard New Personnel
                                </span>
                            )}
                        </h3>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            {/* Employee Number */}
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Employee ID</label>
                                <div className="relative">
                                    <ShieldCheck className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                                    <input
                                        className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-slate-900 placeholder-slate-400 text-sm font-mono transition-all disabled:opacity-50 disabled:bg-slate-100"
                                        name="employeeNumber"
                                        placeholder="EMP-001"
                                        value={form.employeeNumber}
                                        onChange={handleChange}
                                        disabled={isEditing || isLoading}
                                        required
                                    />
                                </div>
                            </div>

                            {/* Names Grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">First Name</label>
                                    <input
                                        className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-slate-900 placeholder-slate-400 text-sm transition-all"
                                        name="firstName"
                                        placeholder="Jane"
                                        value={form.firstName}
                                        onChange={handleChange}
                                        disabled={isLoading}
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Last Name</label>
                                    <input
                                        className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-slate-900 placeholder-slate-400 text-sm transition-all"
                                        name="lastName"
                                        placeholder="Doe"
                                        value={form.lastName}
                                        onChange={handleChange}
                                        disabled={isLoading}
                                        required
                                    />
                                </div>
                            </div>

                            {/* Position */}
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Position / Role</label>
                                <div className="relative">
                                    <Briefcase className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                                    <input
                                        className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-slate-900 placeholder-slate-400 text-sm transition-all"
                                        name="position"
                                        placeholder="Senior Developer"
                                        value={form.position}
                                        onChange={handleChange}
                                        disabled={isLoading}
                                    />
                                </div>
                            </div>

                            {/* Telephone */}
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Telephone Contact</label>
                                <div className="relative">
                                    <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                                    <input
                                        className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-slate-900 placeholder-slate-400 text-sm transition-all"
                                        name="telephone"
                                        placeholder="+1 (555) 000-0000"
                                        value={form.telephone}
                                        onChange={handleChange}
                                        disabled={isLoading}
                                    />
                                </div>
                            </div>

                            {/* Address */}
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Residential Address</label>
                                <div className="relative">
                                    <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-3.5" />
                                    <input
                                        className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-slate-900 placeholder-slate-400 text-sm transition-all"
                                        name="address"
                                        placeholder="Suite 404, Silicon Valley"
                                        value={form.address}
                                        onChange={handleChange}
                                        disabled={isLoading}
                                    />
                                </div>
                            </div>

                            {/* Structural Settings Grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Gender Identity</label>
                                    <div className="relative">
                                        <Contact2 className="w-4 h-4 text-slate-400 absolute left-3 top-3.5 pointer-events-none" />
                                        <select
                                            className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-slate-900 text-sm appearance-none cursor-pointer"
                                            name="gender"
                                            value={form.gender}
                                            onChange={handleChange}
                                            disabled={isLoading}
                                        >
                                            <option>Male</option>
                                            <option>Female</option>
                                        </select>
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Hired Date</label>
                                    <div className="relative">
                                        <Calendar className="w-4 h-4 text-slate-400 absolute left-3 top-3.5 pointer-events-none" />
                                        <input
                                            className="w-full pl-9 pr-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-slate-900 text-sm cursor-pointer"
                                            type="date"
                                            name="hiredDate"
                                            value={form.hiredDate}
                                            onChange={handleChange}
                                            disabled={isLoading}
                                            required
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Department Dropdown */}
                            <div>
                                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">Department Mapping</label>
                                <div className="relative">
                                    <Layers className="w-4 h-4 text-slate-400 absolute left-3 top-3.5 pointer-events-none" />
                                    <select
                                        className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:border-blue-500 focus:ring-1 focus:ring-blue-500 text-slate-900 text-sm appearance-none cursor-pointer"
                                        name="departmentCode"
                                        value={form.departmentCode}
                                        onChange={handleChange}
                                        disabled={isLoading}
                                        required
                                    >
                                        <option value="">Choose organizational domain</option>
                                        {departments.map((d) => (
                                            <option key={d.departmentCode} value={d.departmentCode}>
                                                {d.departmentName}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            {/* Button Footer Group */}
                            <div className="flex gap-2 pt-2">
                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className={`flex-1 text-white font-bold py-2.5 px-4 rounded-xl transition duration-200 shadow-md flex items-center justify-center gap-1.5 text-sm cursor-pointer disabled:opacity-50 ${
                                        isEditing 
                                            ? 'bg-amber-500 hover:bg-amber-600 shadow-amber-500/10' 
                                            : 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-600/10'
                                    }`}
                                >
                                    <Check className="w-4 h-4 stroke-[2.5]" />
                                    <span>{isEditing ? 'Save Profile' : 'Onboard Employee'}</span>
                                </button>

                                {isEditing && (
                                    <button
                                        type="button"
                                        onClick={clearForm}
                                        disabled={isLoading}
                                        className="bg-slate-200 hover:bg-slate-300 text-slate-700 font-medium py-2.5 px-3.5 rounded-xl transition text-sm flex items-center justify-center cursor-pointer"
                                    >
                                        <X className="w-4 h-4" />
                                    </button>
                                )}
                            </div>
                        </form>
                    </div>

                    {/* Records List Table Panel */}
                    <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col">
                        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                            <h3 className="font-bold tracking-wide text-xs uppercase flex items-center gap-2 text-blue-600">
                                <Users className="w-4 h-4" /> Personnel Roster Matrix
                            </h3>
                            <span className="bg-white text-slate-600 text-xs px-2.5 py-1 rounded-full border border-slate-200 font-mono">
                                Headcount: {employees.length}
                            </span>
                        </div>

                        {/* Table */}
                        <div className="overflow-x-auto w-full">
                            <table className="w-full text-left border-collapse min-w-[650px]">
                                <thead>
                                    <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500">
                                        <th className="px-6 py-3.5">ID No.</th>
                                        <th className="px-6 py-3.5">Full Legal Name</th>
                                        <th className="px-6 py-3.5">Position / Scope</th>
                                        <th className="px-6 py-3.5">Department Entity</th>
                                        <th className="px-6 py-3.5 text-right">Operations</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-slate-100 text-sm">
                                    {employees.length > 0 ? (
                                        employees.map((e) => {
                                            const activeTargetEdit = form.employeeNumber === e.employeeNumber && isEditing;
                                            return (
                                                <tr 
                                                    key={e.employeeNumber}
                                                    className={`transition-colors group ${
                                                        activeTargetEdit ? 'bg-amber-50/70 hover:bg-amber-50' : 'hover:bg-slate-50/50'
                                                    }`}
                                                >
                                                    <td className="px-6 py-4 font-mono font-semibold text-xs">
                                                        <span className="bg-slate-100 px-2 py-1 rounded border border-slate-200 text-slate-700">
                                                            {e.employeeNumber}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4 font-bold text-slate-900">
                                                        {e.firstName} {e.lastName}
                                                    </td>
                                                    <td className="px-6 py-4 text-slate-600 font-medium">
                                                        {e.position || '—'}
                                                    </td>
                                                    <td className="px-6 py-4">
                                                        <span className={`inline-flex items-center text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                                                            e.departmentName 
                                                                ? 'bg-blue-50 text-blue-700 border border-blue-100' 
                                                                : 'bg-slate-100 text-slate-500 border border-slate-200'
                                                        }`}>
                                                            {e.departmentName ? (
                                                                <>
                                                                    <CheckCircle2 className="w-3 h-3 mr-1 inline text-blue-600" />
                                                                    {e.departmentName}
                                                                </>
                                                            ) : 'Unassigned'}
                                                        </span>
                                                    </td>
                                                    <td className="px-6 py-4 text-right">
                                                        <div className="inline-flex gap-1 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                                                            <button
                                                                onClick={() => handleEdit(e)}
                                                                className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition"
                                                                title="Modify profile parameters"
                                                            >
                                                                <Edit3 className="w-4 h-4" />
                                                            </button>
                                                            <button
                                                                onClick={() => handleDelete(e.employeeNumber)}
                                                                className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition"
                                                                title="Purge record"
                                                            >
                                                                <Trash2 className="w-4 h-4" />
                                                            </button>
                                                        </div>
                                                    </td>
                                                </tr>
                                            );
                                        })
                                    ) : (
                                        <tr>
                                            <td colSpan="5" className="text-center py-16 text-slate-400">
                                                <Users className="w-8 h-8 mx-auto mb-2 text-slate-300 stroke-[1.5]" />
                                                <p className="text-sm font-medium">No system personnel directories populated.</p>
                                            </td>
                                        </tr>
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Employee;