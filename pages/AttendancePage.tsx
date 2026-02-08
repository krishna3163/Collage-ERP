
import React, { useState } from 'react';
import { User, UserRole } from '../types';
import { MOCK_ATTENDANCE } from '../constants';
import { CheckCircle2, XCircle, AlertCircle, Search, Filter } from 'lucide-react';

const AttendancePage: React.FC<{ user: User }> = ({ user }) => {
  const isFaculty = user.role === UserRole.FACULTY;
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Attendance Tracker</h2>
          <p className="text-slate-500">View and manage your academic presence</p>
        </div>
        {isFaculty && (
          <button className="bg-indigo-600 text-white px-6 py-3 rounded-2xl font-semibold shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 transition-all">
            Take New Attendance
          </button>
        )}
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search subjects..." 
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/5 transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button className="flex items-center gap-2 px-6 py-3 border border-slate-200 rounded-2xl text-slate-600 hover:bg-slate-50 transition-all font-medium">
            <Filter className="w-4 h-4" />
            Filters
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                <th className="px-8 py-4">Subject Name</th>
                <th className="px-8 py-4">Status</th>
                <th className="px-8 py-4">Classes Attended</th>
                <th className="px-8 py-4">Total Classes</th>
                <th className="px-8 py-4">Percentage</th>
                <th className="px-8 py-4 text-right">Trend</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {MOCK_ATTENDANCE
                .filter(a => a.subject.toLowerCase().includes(searchTerm.toLowerCase()))
                .map((row, idx) => {
                const status = row.percentage >= 75 ? 'Safe' : 'Critical';
                return (
                  <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-8 py-5">
                      <p className="font-semibold text-slate-900">{row.subject}</p>
                      <p className="text-xs text-slate-400 mt-0.5">Core Module</p>
                    </td>
                    <td className="px-8 py-5">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                        status === 'Safe' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'
                      }`}>
                        {status === 'Safe' ? <CheckCircle2 className="w-3 h-3" /> : <AlertCircle className="w-3 h-3" />}
                        {status}
                      </span>
                    </td>
                    <td className="px-8 py-5 text-slate-600 font-medium">{row.attendedClasses}</td>
                    <td className="px-8 py-5 text-slate-600 font-medium">{row.totalClasses}</td>
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-3">
                        <div className="flex-1 w-24 h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div 
                            className={`h-full transition-all duration-1000 ${row.percentage >= 75 ? 'bg-indigo-600' : 'bg-rose-500'}`} 
                            style={{ width: `${row.percentage}%` }}
                          />
                        </div>
                        <span className="text-sm font-bold text-slate-900">{row.percentage}%</span>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-right">
                      <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-lg">+2.4%</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AttendancePage;
