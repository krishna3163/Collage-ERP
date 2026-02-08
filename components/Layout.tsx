
import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  UserCircle, 
  CalendarCheck, 
  FileCheck, 
  CreditCard, 
  Bell, 
  LogOut, 
  Menu, 
  X,
  UserPlus,
  BookOpen,
  CalendarDays,
  Library,
  Briefcase,
  Star,
  Users,
  Settings,
  Bus,
  Activity,
  ChevronDown,
  Lock
} from 'lucide-react';
import { UserRole, User } from '../types';

interface LayoutProps {
  user: User | null;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ user, activeTab, setActiveTab, onLogout, children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const navigation = [
    { name: 'Dashboard', id: 'dashboard', icon: LayoutDashboard, roles: [UserRole.STUDENT, UserRole.FACULTY, UserRole.ADMIN] },
    { name: 'Profile', id: 'profile', icon: UserCircle, roles: [UserRole.STUDENT, UserRole.FACULTY, UserRole.ADMIN] },
    { name: 'Academic Details', id: 'academic-details', icon: BookOpen, roles: [UserRole.STUDENT, UserRole.FACULTY] },
    { name: 'Academic Calendar', id: 'academic-calendar', icon: CalendarDays, roles: [UserRole.STUDENT, UserRole.FACULTY, UserRole.ADMIN] },
    { name: 'Attendance', id: 'attendance', icon: CalendarCheck, roles: [UserRole.STUDENT, UserRole.FACULTY] },
    { name: 'Library', id: 'library', icon: Library, roles: [UserRole.STUDENT] },
    { name: 'Placement', id: 'placement', icon: Briefcase, roles: [UserRole.STUDENT] },
    { name: 'Activities', id: 'activities', icon: Activity, roles: [UserRole.STUDENT] },
    { name: 'Results', id: 'results', icon: FileCheck, roles: [UserRole.STUDENT, UserRole.FACULTY] },
    { name: 'Fees & Finance', id: 'fees', icon: CreditCard, roles: [UserRole.STUDENT, UserRole.ADMIN] },
    { name: 'Feedback', id: 'feedback', icon: Star, roles: [UserRole.STUDENT] },
    { name: 'Directory', id: 'directory', icon: Users, roles: [UserRole.STUDENT, UserRole.FACULTY, UserRole.ADMIN] },
    { name: 'Notice Board', id: 'notices', icon: Bell, roles: [UserRole.STUDENT, UserRole.FACULTY, UserRole.ADMIN] },
    { name: 'Manage Students', id: 'manage-students', icon: UserPlus, roles: [UserRole.ADMIN] },
    { name: 'Change Password', id: 'security', icon: Lock, roles: [UserRole.STUDENT, UserRole.FACULTY, UserRole.ADMIN] },
  ];

  const filteredNav = navigation.filter(item => user && item.roles.includes(user.role));

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <aside className={`
        fixed inset-y-0 left-0 w-64 bg-slate-900 text-white transform transition-transform duration-200 ease-in-out z-50 lg:relative lg:translate-x-0 overflow-y-auto
        ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="sticky top-0 bg-slate-900 z-10 flex items-center justify-between p-6 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">EduNexus</span>
          </div>
          <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden text-slate-400">
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="p-4 space-y-1">
          <p className="px-4 py-2 text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">Menu</p>
          {filteredNav.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setIsSidebarOpen(false);
              }}
              className={`
                w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200
                ${activeTab === item.id 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20' 
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'}
              `}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium text-sm">{item.name}</span>
            </button>
          ))}
        </nav>

        <div className="p-4 mt-auto">
          <button 
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-xl transition-all"
          >
            <LogOut className="w-5 h-5" />
            <span className="font-medium text-sm">Logout</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-8 shrink-0">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 text-slate-500 hover:bg-slate-100 rounded-lg"
            >
              <Menu className="w-6 h-6" />
            </button>
            <h1 className="text-lg font-semibold text-slate-800 capitalize">
              {activeTab.replace('-', ' ')}
            </h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden sm:block text-right">
              <p className="text-sm font-semibold text-slate-900">{user?.name}</p>
              <p className="text-xs text-slate-500 capitalize">{user?.role}</p>
            </div>
            <img 
              src={user?.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.name}`} 
              alt="Avatar" 
              className="w-10 h-10 rounded-full border-2 border-slate-100 shadow-sm"
            />
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-4 lg:p-8 scroll-smooth">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
