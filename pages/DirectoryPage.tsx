
import React, { useState } from 'react';
import { MOCK_FACULTY } from '../constants';
import { Mail, Briefcase, GraduationCap, Search } from 'lucide-react';

const DirectoryPage: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'Associated' | 'Other'>('All');

  const filtered = MOCK_FACULTY.filter(f => filter === 'All' || f.type === filter);

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex gap-2 p-1 bg-slate-100 rounded-2xl">
          {['All', 'Associated', 'Other'].map(type => (
            <button
              key={type}
              onClick={() => setFilter(type as any)}
              className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
                filter === type ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-80">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input type="text" placeholder="Search directory..." className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl outline-none" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((member, idx) => (
          <div key={idx} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="flex items-center gap-4 mb-6">
              <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${member.name}`} className="w-16 h-16 rounded-2xl bg-indigo-50" />
              <div>
                <h3 className="text-xl font-bold text-slate-900">{member.name}</h3>
                <p className="text-xs font-bold text-indigo-600 uppercase tracking-widest">{member.designation}</p>
              </div>
            </div>
            <div className="space-y-4 pt-6 border-t border-slate-50">
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <GraduationCap className="w-4 h-4 text-slate-400" />
                <span>{member.specialization}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <Briefcase className="w-4 h-4 text-slate-400" />
                <span>{member.department}</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-600">
                <Mail className="w-4 h-4 text-slate-400" />
                <span className="truncate">{member.email}</span>
              </div>
            </div>
            <button className="mt-8 w-full py-3 bg-slate-900 text-white rounded-xl font-bold text-sm hover:bg-slate-800 transition-all">
              Message
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DirectoryPage;
