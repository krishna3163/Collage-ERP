
import React, { useState, useEffect } from 'react';
import { User, UserRole, Notice } from './types';
import { MOCK_NOTICES } from './constants';
import Layout from './components/Layout';
import LoginPage from './pages/LoginPage';
import StudentDashboard from './pages/StudentDashboard';
import AttendancePage from './pages/AttendancePage';
import NoticePage from './pages/NoticePage';
import ResultPage from './pages/ResultPage';
import FeePage from './pages/FeePage';
import ProfilePage from './pages/ProfilePage';
import AdminManagement from './pages/AdminManagement';
import AcademicCalendarPage from './pages/AcademicCalendarPage';
import AcademicDetailsPage from './pages/AcademicDetailsPage';
import LibraryPage from './pages/LibraryPage';
import PlacementPage from './pages/PlacementPage';
import ActivitiesPage from './pages/ActivitiesPage';
import FeedbackPage from './pages/FeedbackPage';
import DirectoryPage from './pages/DirectoryPage';
import SecurityPage from './pages/SecurityPage';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [notices, setNotices] = useState<Notice[]>(MOCK_NOTICES);

  useEffect(() => {
    const savedUser = localStorage.getItem('edu_user');
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        localStorage.removeItem('edu_user');
      }
    }
  }, []);

  const handleLogin = (u: User) => {
    setUser(u);
    localStorage.setItem('edu_user', JSON.stringify(u));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('edu_user');
    setActiveTab('dashboard');
  };

  if (!user) {
    return <LoginPage onLogin={handleLogin} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <StudentDashboard user={user} />;
      case 'profile': return <ProfilePage user={user} />;
      case 'attendance': return <AttendancePage user={user} />;
      case 'notices': return <NoticePage notices={notices} onAddNotice={(n) => setNotices([n, ...notices])} user={user} />;
      case 'results': return <ResultPage />;
      case 'fees': return <FeePage />;
      case 'manage-students': return <AdminManagement />;
      case 'academic-calendar': return <AcademicCalendarPage />;
      case 'academic-details': return <AcademicDetailsPage />;
      case 'library': return <LibraryPage />;
      case 'placement': return <PlacementPage />;
      case 'activities': return <ActivitiesPage />;
      case 'feedback': return <FeedbackPage user={user} />;
      case 'directory': return <DirectoryPage />;
      case 'security': return <SecurityPage />;
      default: return <StudentDashboard user={user} />;
    }
  };

  return (
    <Layout 
      user={user} 
      activeTab={activeTab} 
      setActiveTab={setActiveTab} 
      onLogout={handleLogout}
    >
      {renderContent()}
    </Layout>
  );
};

export default App;
