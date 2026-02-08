
import React, { useState, useEffect } from 'react';
import { User, UserRole } from '../types';
import { StatsCard } from '../components/DashboardStats';
import { 
  Users, 
  Calendar, 
  BookOpen, 
  TrendingUp, 
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { MOCK_ATTENDANCE, MOCK_RESULTS, MOCK_NOTICES } from '../constants';
import { getAcademicAdvice } from '../services/geminiService';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const StudentDashboard: React.FC<{ user: User }> = ({ user }) => {
  const [advice, setAdvice] = useState<string>("Analyzing your academic progress...");
  const [loadingAdvice, setLoadingAdvice] = useState(true);

  useEffect(() => {
    const fetchAdvice = async () => {
      setLoadingAdvice(true);
      const res = await getAcademicAdvice(MOCK_ATTENDANCE, MOCK_RESULTS);
      setAdvice(res);
      setLoadingAdvice(false);
    };
    fetchAdvice();
  }, []);

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Welcome Banner */}
      <div className="bg-indigo-600 rounded-3xl p-8 text-white relative overflow-hidden shadow-2xl shadow-indigo-200">
        <div className="relative z-10">
          <h2 className="text-3xl font-bold mb-2">Welcome back, {user.name}!</h2>
          <p className="text-indigo-100 max-w-md">Your semester progress is looking strong. Check out your latest attendance and updates below.</p>
        </div>
        <div className="absolute top-0 right-0 p-8 opacity-20 transform translate-x-1/4 -translate-y-1/4">
          <Sparkles className="w-64 h-64" />
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard 
          title="Overall Attendance" 
          value="87.5%" 
          description="Above required threshold" 
          icon={Calendar} 
          color="blue" 
        />
        <StatsCard 
          title="Current SGPA" 
          value="8.9" 
          description="Based on mid-term marks" 
          icon={TrendingUp} 
          color="green" 
        />
        <StatsCard 
          title="Total Subjects" 
          value="6" 
          description="Fall Semester 2024" 
          icon={BookOpen} 
          color="purple" 
        />
        <StatsCard 
          title="Active Notices" 
          value={MOCK_NOTICES.length} 
          description="Check the notice board" 
          icon={Users} 
          color="amber" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Attendance Chart */}
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-bold text-slate-900">Attendance Analytics</h3>
              <p className="text-sm text-slate-500">Subject-wise presence (%)</p>
            </div>
            <button className="text-indigo-600 font-semibold text-sm hover:underline flex items-center gap-1">
              Details <ArrowRight className="w-4 h-4" />
            </button>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MOCK_ATTENDANCE}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="subject" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontSize: 12}} domain={[0, 100]} />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="percentage" radius={[8, 8, 0, 0]} barSize={40}>
                  {MOCK_ATTENDANCE.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.percentage < 75 ? '#f43f5e' : '#4f46e5'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Insight Section */}
        <div className="bg-indigo-50 border border-indigo-100 p-8 rounded-3xl flex flex-col">
          <div className="flex items-center gap-2 text-indigo-700 font-bold mb-6">
            <Sparkles className="w-5 h-5" />
            <span>AI Academic Advisor</span>
          </div>
          
          <div className="flex-1">
            {loadingAdvice ? (
              <div className="animate-pulse space-y-4">
                <div className="h-4 bg-indigo-200 rounded w-3/4"></div>
                <div className="h-4 bg-indigo-200 rounded w-full"></div>
                <div className="h-4 bg-indigo-200 rounded w-5/6"></div>
              </div>
            ) : (
              <div className="prose prose-sm prose-indigo whitespace-pre-line text-indigo-900 font-medium">
                {advice}
              </div>
            )}
          </div>

          <div className="mt-8 pt-6 border-t border-indigo-200">
            <p className="text-xs text-indigo-400 italic">Insights generated by EduNexus AI based on your performance data.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
