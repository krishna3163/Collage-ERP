
import React, { useState } from 'react';
import { MOCK_TOPICS } from '../constants';
import { BookOpen, CheckCircle2, Circle, Clock } from 'lucide-react';

const AcademicDetailsPage: React.FC = () => {
  const [activeType, setActiveType] = useState<'All' | 'Theory' | 'Lab'>('All');

  const filteredTopics = MOCK_TOPICS.filter(t => activeType === 'All' || t.type === activeType);

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="flex gap-2">
        {['All', 'Theory', 'Lab'].map(type => (
          <button
            key={type}
            onClick={() => setActiveType(type as any)}
            className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${
              activeType === type ? 'bg-indigo-600 text-white' : 'bg-white text-slate-600 border border-slate-200'
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
            <tr>
              <th className="px-8 py-4">Subject</th>
              <th className="px-8 py-4">Topic Title</th>
              <th className="px-8 py-4">Type</th>
              <th className="px-8 py-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredTopics.map((topic) => (
              <tr key={topic.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-8 py-5 font-bold text-slate-900">{topic.subject}</td>
                <td className="px-8 py-5 text-slate-600">{topic.title}</td>
                <td className="px-8 py-5">
                  <span className={`px-3 py-1 rounded-lg text-xs font-bold ${
                    topic.type === 'Lab' ? 'bg-emerald-50 text-emerald-600' : 'bg-blue-50 text-blue-600'
                  }`}>
                    {topic.type}
                  </span>
                </td>
                <td className="px-8 py-5">
                  <div className="flex items-center gap-2">
                    {topic.status === 'Completed' ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-300" />
                    )}
                    <span className={`text-sm font-medium ${topic.status === 'Completed' ? 'text-emerald-600' : 'text-slate-400'}`}>
                      {topic.status}
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AcademicDetailsPage;
