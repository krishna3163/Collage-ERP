
import React from 'react';
import { MOCK_CALENDAR } from '../constants';
import { Calendar, MapPin, Clock, Tag } from 'lucide-react';

const AcademicCalendarPage: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
        <h2 className="text-2xl font-bold text-slate-900 mb-6">Academic Year 2023-24</h2>
        <div className="grid grid-cols-1 gap-4">
          {MOCK_CALENDAR.map((event, idx) => (
            <div key={idx} className="flex items-start gap-6 p-6 bg-slate-50 rounded-2xl border border-transparent hover:border-indigo-100 transition-all group">
              <div className="flex flex-col items-center justify-center w-20 h-20 bg-white rounded-2xl shadow-sm border border-slate-100 group-hover:border-indigo-200 transition-colors">
                <span className="text-xs font-bold text-slate-400 uppercase">{new Date(event.date).toLocaleString('default', { month: 'short' })}</span>
                <span className="text-2xl font-black text-slate-900">{new Date(event.date).getDate()}</span>
              </div>
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-slate-900">{event.title}</h3>
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    event.type === 'Exam' ? 'bg-rose-100 text-rose-600' :
                    event.type === 'Holiday' ? 'bg-amber-100 text-amber-600' :
                    'bg-indigo-100 text-indigo-600'
                  }`}>
                    {event.type}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-sm text-slate-500">
                  <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> 09:00 AM - 05:00 PM</span>
                  <span className="flex items-center gap-1.5"><MapPin className="w-4 h-4" /> Main Campus</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AcademicCalendarPage;
