
import React from 'react';
import { Activity, Trophy, Star, Users } from 'lucide-react';

const ActivitiesPage: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6">
          <div className="flex items-center gap-4">
            <div className="p-4 bg-indigo-50 text-indigo-600 rounded-2xl">
              <Trophy className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900">Cultural Participation</h3>
          </div>
          <div className="space-y-4">
            <div className="p-4 bg-slate-50 rounded-2xl border border-transparent hover:border-indigo-100 transition-all">
              <p className="font-bold text-slate-900">Winner: National Hackathon 2023</p>
              <p className="text-sm text-slate-500">Represented University in Web Innovation track.</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-2xl border border-transparent hover:border-indigo-100 transition-all">
              <p className="font-bold text-slate-900">Finalist: Annual Coding Clash</p>
              <p className="text-sm text-slate-500">Top 10 among 500+ participants.</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6">
          <div className="flex items-center gap-4">
            <div className="p-4 bg-rose-50 text-rose-600 rounded-2xl">
              <Star className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900">Sports & Athletics</h3>
          </div>
          <div className="space-y-4">
            <div className="p-4 bg-slate-50 rounded-2xl border border-transparent hover:border-indigo-100 transition-all">
              <p className="font-bold text-slate-900">Basketball Team Captain</p>
              <p className="text-sm text-slate-500">Lead the team to inter-university finals.</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-2xl border border-transparent hover:border-indigo-100 transition-all">
              <p className="font-bold text-slate-900">Gold Medal: 400m Sprint</p>
              <p className="text-sm text-slate-500">Annual University Sports Meet 2024.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActivitiesPage;
