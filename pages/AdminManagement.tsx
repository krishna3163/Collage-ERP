
import React from 'react';
import { UserPlus, Search, Download, Trash2, Edit2, ShieldAlert } from 'lucide-react';

const AdminManagement: React.FC = () => {
  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Student Administration</h2>
          <p className="text-slate-500">Register new students and manage existing records</p>
        </div>
        <div className="flex gap-2">
           <button className="flex items-center gap-2 bg-slate-100 text-slate-700 px-6 py-3 rounded-2xl font-bold hover:bg-slate-200 transition-all">
            <Download className="w-5 h-5" />
            Export CSV
          </button>
          <button className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-2xl font-bold shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 transition-all">
            <UserPlus className="w-5 h-5" />
            Add New Student
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-100">
           <div className="relative max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search by ID, Name or Roll No..." 
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl outline-none focus:ring-4 focus:ring-indigo-500/5 transition-all"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
              <tr>
                <th className="px-8 py-4">Student</th>
                <th className="px-8 py-4">University ID</th>
                <th className="px-8 py-4">Course</th>
                <th className="px-8 py-4">Status</th>
                <th className="px-8 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {[
                { name: 'Alice Johnson', id: '2024-001', roll: '2024CS101', course: 'B.Tech CSE', status: 'Active' },
                { name: 'Bob Smith', id: '2024-002', roll: '2024CS102', course: 'B.Tech CSE', status: 'Active' },
                { name: 'Charlie Brown', id: '2024-003', roll: '2024CS103', course: 'B.Tech ECE', status: 'On Hold' },
                { name: 'Diana Prince', id: '2024-004', roll: '2024CS104', course: 'B.Tech ME', status: 'Active' },
              ].map((s, idx) => (
                <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-8 py-5">
                    <div className="flex items-center gap-3">
                      <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${s.name}`} className="w-10 h-10 rounded-xl bg-slate-100" />
                      <div>
                        <p className="font-bold text-slate-900">{s.name}</p>
                        <p className="text-xs text-slate-500">{s.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-5 text-slate-600 font-medium">{s.roll}</td>
                  <td className="px-8 py-5 text-slate-600 font-medium">{s.course}</td>
                  <td className="px-8 py-5">
                    <span className={`inline-flex px-3 py-1 rounded-full text-xs font-bold ${
                      s.status === 'Active' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'
                    }`}>
                      {s.status}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-right space-x-2">
                    <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all">
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-6 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-sm text-slate-500 font-medium">
          <p>Showing 4 of 240 students</p>
          <div className="flex gap-2">
            <button className="px-4 py-2 border border-slate-200 rounded-xl hover:bg-white transition-all disabled:opacity-50" disabled>Previous</button>
            <button className="px-4 py-2 border border-slate-200 rounded-xl hover:bg-white transition-all">Next</button>
          </div>
        </div>
      </div>

      <div className="bg-rose-50 border border-rose-100 p-8 rounded-3xl flex items-center gap-6">
        <div className="p-4 bg-white rounded-2xl text-rose-600 shadow-sm shrink-0">
          <ShieldAlert className="w-8 h-8" />
        </div>
        <div>
           <h4 className="text-lg font-bold text-rose-900">System Security Alert</h4>
           <p className="text-rose-700 leading-relaxed">There are 3 pending user verification requests that require immediate administrative review. Please audit the 'Users' log for more details.</p>
        </div>
      </div>
    </div>
  );
};

export default AdminManagement;
