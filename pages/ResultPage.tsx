
import React from 'react';
import { MOCK_RESULTS } from '../constants';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Trophy, Award, GraduationCap } from 'lucide-react';

const ResultPage: React.FC = () => {
  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 flex items-center gap-4">
          <div className="p-4 bg-amber-50 text-amber-600 rounded-2xl">
            <Trophy className="w-8 h-8" />
          </div>
          <div>
            <p className="text-slate-500 text-sm font-medium">Cumulative GPA</p>
            <h3 className="text-2xl font-bold">8.42</h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 flex items-center gap-4">
          <div className="p-4 bg-indigo-50 text-indigo-600 rounded-2xl">
            <Award className="w-8 h-8" />
          </div>
          <div>
            <p className="text-slate-500 text-sm font-medium">Last Semester SGPA</p>
            <h3 className="text-2xl font-bold">8.9</h3>
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 flex items-center gap-4">
          <div className="p-4 bg-emerald-50 text-emerald-600 rounded-2xl">
            <GraduationCap className="w-8 h-8" />
          </div>
          <div>
            <p className="text-slate-500 text-sm font-medium">Credits Earned</p>
            <h3 className="text-2xl font-bold">128 / 180</h3>
          </div>
        </div>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
        <h3 className="text-xl font-bold mb-8">GPA Trend Analytics</h3>
        <div className="h-[350px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={MOCK_RESULTS}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="semester" label={{ value: 'Semester', position: 'insideBottom', offset: -5 }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 10]} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
              <Line type="monotone" dataKey="sgpa" stroke="#4f46e5" strokeWidth={4} dot={{ r: 6, fill: '#4f46e5' }} activeDot={{ r: 8 }} />
              <Line type="monotone" dataKey="cgpa" stroke="#10b981" strokeWidth={4} dot={{ r: 6, fill: '#10b981' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="space-y-6">
        <h3 className="text-xl font-bold text-slate-900">Semester Wise Breakdown</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {MOCK_RESULTS.map((res, i) => (
            <div key={i} className="bg-white rounded-3xl overflow-hidden border border-slate-100">
              <div className="bg-slate-50 px-6 py-4 flex justify-between items-center">
                <h4 className="font-bold text-slate-900">Semester {res.semester}</h4>
                <span className="text-indigo-600 font-bold">SGPA: {res.sgpa}</span>
              </div>
              <div className="p-6">
                <table className="w-full">
                  <thead>
                    <tr className="text-left text-xs text-slate-400 font-bold uppercase tracking-wider border-b border-slate-50 pb-2">
                      <th className="pb-4">Subject</th>
                      <th className="pb-4">Marks</th>
                      <th className="pb-4 text-right">Grade</th>
                    </tr>
                  </thead>
                  <tbody>
                    {res.subjects.map((sub, j) => (
                      <tr key={j} className="text-sm border-b last:border-0 border-slate-50">
                        <td className="py-4 font-medium text-slate-700">{sub.name}</td>
                        <td className="py-4 text-slate-600">{sub.marks}</td>
                        <td className="py-4 text-right">
                          <span className="px-2.5 py-1 bg-indigo-50 text-indigo-600 rounded-lg font-bold">{sub.grade}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ResultPage;
