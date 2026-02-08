
import React from 'react';
import { MOCK_PLACEMENTS } from '../constants';
import { Briefcase, Building2, TrendingUp, DollarSign } from 'lucide-react';

const PlacementPage: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="bg-indigo-900 text-white p-10 rounded-[2.5rem] relative overflow-hidden shadow-2xl">
        <div className="relative z-10">
          <h2 className="text-3xl font-bold mb-2">Career Hub</h2>
          <p className="text-indigo-200">Track your internship and job applications in real-time.</p>
        </div>
        <div className="absolute top-0 right-0 p-10 opacity-10">
          <Briefcase className="w-48 h-48" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 text-center">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Drives Attended</p>
          <p className="text-3xl font-black">12</p>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 text-center">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Offers Received</p>
          <p className="text-3xl font-black text-emerald-600">2</p>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 text-center">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Highest Package</p>
          <p className="text-3xl font-black text-indigo-600">$120k</p>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 text-center">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Tests Pending</p>
          <p className="text-3xl font-black text-amber-600">3</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-100">
          <h3 className="text-xl font-bold">Recent Applications</h3>
        </div>
        <div className="p-4 space-y-4">
          {MOCK_PLACEMENTS.map((p, idx) => (
            <div key={idx} className="flex items-center justify-between p-6 bg-slate-50 rounded-2xl">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white rounded-xl shadow-sm text-indigo-600">
                  <Building2 className="w-6 h-6" />
                </div>
                <div>
                  <p className="font-bold text-slate-900">{p.company}</p>
                  <p className="text-sm text-slate-500">{p.role}</p>
                </div>
              </div>
              <div className="text-right">
                <span className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider ${
                  p.status === 'Selected' ? 'bg-emerald-100 text-emerald-600' :
                  p.status === 'Rejected' ? 'bg-rose-100 text-rose-600' :
                  'bg-blue-100 text-blue-600'
                }`}>
                  {p.status}
                </span>
                <p className="text-sm font-bold text-slate-900 mt-2">{p.package}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PlacementPage;
