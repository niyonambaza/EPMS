import React, { useState, useEffect } from 'react';
import { 
  Building2, 
  Plus, 
  Edit3, 
  Trash2, 
  X, 
  Check, 
  AlertCircle, 
  FolderOpen,
  Hash,
  FileText
} from 'lucide-react';
import api from '../api';

const Department = () => {
  const [departments, setDepartments] = useState([]);
  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [editingCode, setEditingCode] = useState(null);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const fetchDepartments = async () => {
    try {
      const res = await api.get('/departments');
      setDepartments(res.data);
    } catch (err) {
      setError('Failed to retrieve department records from the server.');
    }
  };

  useEffect(() => {
    fetchDepartments();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      if (editingCode) {
        await api.put(`/departments/${editingCode}`, {
          departmentName: name,
        });
        setEditingCode(null);
      } else {
        await api.post('/departments', {
          departmentCode: code,
          departmentName: name,
        });
      }

      setCode('');
      setName('');
      fetchDepartments();
    } catch (err) {
      setError(err.response?.data?.error || 'The system was unable to commit your transaction.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleEdit = (dept) => {
    setError('');
    setEditingCode(dept.departmentCode);
    setCode(dept.departmentCode);
    setName(dept.departmentName);
  };

  const handleDelete = async (deptCode) => {
    if (window.confirm('Are you sure you want to permanently delete this department?')) {
      try {
        setError('');
        await api.delete(`/departments/${deptCode}`);
        if (editingCode === deptCode) resetForm();
        fetchDepartments();
      } catch (err) {
        setError('Transaction execution halted. Dependent records may prevent deletion.');
      }
    }
  };

  const resetForm = () => {
    setEditingCode(null);
    setCode('');
    setName('');
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 bg-slate-50 min-h-screen text-slate-800 antialiased">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header Block */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-50 rounded-full mix-blend-multiply filter blur-xl opacity-70 pointer-events-none" />
          
          <div className="flex items-center gap-4 relative z-10">
            <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-600/20 shrink-0">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                Department Architecture
              </h2>
              <p className="text-sm text-slate-500 mt-0.5">
                Configure, structuralize, and supervise organization units.
              </p>
            </div>
          </div>
        </div>

        {/* Global Error Banner */}
        {error && (
          <div className="bg-rose-50 border border-rose-200 text-rose-800 p-4 rounded-xl text-sm flex items-start gap-3 shadow-sm">
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
            <div className="font-medium">{error}</div>
          </div>
        )}

        {/* Responsive Dual Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          
          {/* Action/Form Panel */}
          <div className="bg-white border border-slate-200/80 rounded-2xl shadow-sm p-6 sticky top-6">
            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
              {editingCode ? (
                <span className="text-amber-600 flex items-center gap-2">
                  <Edit3 className="w-4 h-4" /> Modifier Mode
                </span>
              ) : (
                <span className="text-slate-900 flex items-center gap-2">
                  <Plus className="w-4 h-4" /> New Entry Block
                </span>
              )}
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Dept Code Input */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Department Code
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <Hash className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    placeholder="e.g., DEPT-ENG"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    disabled={!!editingCode || isLoading}
                    required
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-50/50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 focus:outline-none text-slate-900 placeholder-slate-400 font-mono text-sm transition-all disabled:opacity-60 disabled:bg-slate-100 disabled:cursor-not-allowed"
                  />
                </div>
              </div>

              {/* Dept Name Input */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  Department Name
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                    <FileText className="w-4 h-4" />
                  </div>
                  <input
                    type="text"
                    placeholder="e.g., Engineering Operations"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    disabled={isLoading}
                    required
                    className="w-full pl-9 pr-4 py-2.5 bg-slate-50/50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 focus:outline-none text-slate-900 placeholder-slate-400 text-sm transition-all disabled:opacity-60"
                  />
                </div>
              </div>

              {/* Combined Dynamic Buttons */}
              <div className="flex gap-2 pt-2">
                <button
                  type="submit"
                  disabled={isLoading}
                  className={`flex-1 text-white font-semibold py-2.5 px-4 rounded-xl transition duration-200 shadow-sm flex items-center justify-center gap-1.5 text-sm cursor-pointer disabled:opacity-50 ${
                    editingCode 
                      ? 'bg-amber-600 hover:bg-amber-700 shadow-amber-600/10' 
                      : 'bg-blue-600 hover:bg-blue-700 shadow-blue-500/10'
                  }`}
                >
                  <Check className="w-4 h-4" />
                  <span>{editingCode ? 'Apply Changes' : 'Commit Record'}</span>
                </button>

                {editingCode && (
                  <button
                    type="button"
                    onClick={resetForm}
                    disabled={isLoading}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-600 font-medium py-2.5 px-3.5 rounded-xl transition text-sm flex items-center justify-center cursor-pointer"
                    title="Cancel edit operation"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Records Display Grid/Table Panel */}
          <div className="lg:col-span-2 bg-white border border-slate-200/80 rounded-2xl shadow-sm overflow-hidden flex flex-col">
            <div className="px-6 py-4 bg-slate-900 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FolderOpen className="w-4 h-4 text-blue-400" />
                <h3 className="font-bold tracking-wide text-sm uppercase">
                  Data Matrix Registry
                </h3>
              </div>
              <span className="bg-slate-800 text-slate-300 text-xs px-2.5 py-1 rounded-full border border-slate-700 font-mono">
                Count: {departments.length}
              </span>
            </div>

            {/* Desktop and Mobile Responsive UI Wrapper */}
            <div className="overflow-x-auto w-full">
              <table className="w-full text-left border-collapse min-w-[500px]">
                <thead>
                  <tr className="bg-slate-50/70 border-b border-slate-200 text-xs font-bold uppercase tracking-wider text-slate-500">
                    <th className="px-6 py-3.5 w-1/4">System Code</th>
                    <th className="px-6 py-3.5 w-1/2">Structural Entity Name</th>
                    <th className="px-6 py-3.5 text-right w-1/4">Operations</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100 text-sm">
                  {departments.length > 0 ? (
                    departments.map((dept) => {
                      const isTargetEditing = editingCode === dept.departmentCode;
                      return (
                        <tr
                          key={dept.departmentCode}
                          className={`transition-colors group ${
                            isTargetEditing ? 'bg-amber-50/40 hover:bg-amber-50/60' : 'hover:bg-slate-50/50'
                          }`}
                        >
                          <td className="px-6 py-4 font-mono font-semibold text-xs text-slate-600">
                            <span className="bg-slate-100 px-2 py-1 rounded border border-slate-200">
                              {dept.departmentCode}
                            </span>
                          </td>

                          <td className="px-6 py-4 font-medium text-slate-900">
                            {dept.departmentName}
                          </td>

                          <td className="px-6 py-4 text-right">
                            <div className="inline-flex gap-1.5 opacity-90 sm:opacity-0 group-hover:opacity-100 transition-opacity duration-150">
                              <button
                                onClick={() => handleEdit(dept)}
                                className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition"
                                title="Edit parameters"
                              >
                                <Edit3 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDelete(dept.departmentCode)}
                                className="p-1.5 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition"
                                title="Purge database record"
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
                      <td colSpan="3" className="text-center py-12 text-slate-400">
                        <Building2 className="w-8 h-8 mx-auto mb-2 text-slate-300 stroke-[1.5]" />
                        <span className="text-sm">No Active Departments Declared.</span>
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

export default Department;