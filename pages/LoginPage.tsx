
import React, { useState } from 'react';
import { UserRole, User } from '../types';
import { BookOpen, GraduationCap, ShieldCheck, UserCog } from 'lucide-react';

interface LoginPageProps {
  onLogin: (user: User) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>(UserRole.STUDENT);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API logic
    const mockUser: User = {
      userId: Math.random().toString(36).substr(2, 9),
      name: email.split('@')[0].replace('.', ' '),
      email: email,
      role: role
    };
    onLogin(mockUser);
  };

  const roleConfigs = [
    { type: UserRole.STUDENT, icon: GraduationCap, label: 'Student', color: 'blue' },
    { type: UserRole.FACULTY, icon: ShieldCheck, label: 'Faculty', color: 'indigo' },
    { type: UserRole.ADMIN, icon: UserCog, label: 'Admin', color: 'slate' }
  ];

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-10">
          <div className="flex justify-center mb-4">
            <div className="bg-indigo-600 p-4 rounded-3xl shadow-xl shadow-indigo-600/30">
              <BookOpen className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight">EduNexus</h1>
          <p className="text-slate-500 mt-2 text-lg">Unified Campus Management Hub</p>
        </div>

        <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
          <div className="flex gap-2 mb-8 p-1 bg-slate-100 rounded-2xl">
            {roleConfigs.map((config) => (
              <button
                key={config.type}
                type="button"
                onClick={() => setRole(config.type)}
                className={`flex-1 flex flex-col items-center gap-2 py-3 px-2 rounded-xl transition-all ${
                  role === config.type 
                    ? 'bg-white text-indigo-600 shadow-md ring-1 ring-slate-200' 
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <config.icon className="w-5 h-5" />
                <span className="text-xs font-bold uppercase tracking-wider">{config.label}</span>
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Institutional Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="j.doe@university.edu"
                className="w-full px-5 py-3 rounded-xl border border-slate-200 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Security Key</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-5 py-3 rounded-xl border border-slate-200 focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all outline-none"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 active:scale-[0.98] transition-all"
            >
              Secure Login
            </button>
          </form>

          <div className="mt-8 text-center">
            <a href="#" className="text-sm font-medium text-slate-500 hover:text-indigo-600 transition-colors">
              Request credentials from Administration
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
