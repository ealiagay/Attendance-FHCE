'use client';

import { useState, useEffect } from 'react';
import { ThemeProvider } from '@/context/theme-context';
import Sidebar from '@/components/layout/sidebar';
import Navbar from '@/components/layout/navbar';
import HeaderBar from '@/components/layout/header-bar';
import LoginPage from '@/components/pages/login';
import DashboardPage from '@/components/pages/dashboard';
import PersonnelPage from '@/components/pages/personnel';
import ReportsPage from '@/components/pages/reports';
import JustificationsPage from '@/components/pages/justifications';
import SchedulesPage from '@/components/pages/schedules';
import SettingsPage from '@/components/pages/settings';
import AttendancePage from '@/components/pages/attendance'; // Added import for AttendancePage

type Page = 'login' | 'dashboard' | 'personnel' | 'reports' | 'justifications' | 'schedules' | 'settings';
type UserRole = 'admin' | 'personnel';

interface AuthenticatedUser {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  telegramLinked: boolean;
}

function AppContent() {
  const [currentPage, setCurrentPage] = useState<Page>('login');
  const [isMobile, setIsMobile] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState<AuthenticatedUser | null>(null);
  const [userRole, setUserRole] = useState<UserRole>('personnel'); // Declared userRole state

  const handleSwitchRole = (role: UserRole) => {
    setUserRole(role);
  };

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleLogin = (email: string, password: string) => {
    // Credential validation
    let user: AuthenticatedUser | null = null;

    if (email === 'admin@gmail.com' && password === '123456') {
      user = {
        id: 'admin-001',
        email: 'admin@gmail.com',
        name: 'Administrador',
        role: 'admin',
        telegramLinked: false,
      };
    } else if (email === 'personal@gmail.com' && password === '123456') {
      user = {
        id: 'personal-001',
        email: 'personal@gmail.com',
        name: 'Juan Pérez',
        role: 'personnel',
        telegramLinked: false,
      };
    }

    if (user) {
      setCurrentUser(user);
      setIsAuthenticated(true);
      setCurrentPage('dashboard');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    setCurrentPage('login');
  };

  const renderPage = () => {
    if (!currentUser) {
      return <LoginPage onLogin={handleLogin} />;
    }

    switch (currentPage) {
      case 'dashboard':
        return <DashboardPage userRole={currentUser.role} user={currentUser} />;
      case 'personnel':
        return <PersonnelPage userRole={currentUser.role} />;
      case 'reports':
        return <ReportsPage />;
      case 'justifications':
        return <JustificationsPage userRole={currentUser.role} user={currentUser} />;
      case 'schedules':
        return <SchedulesPage user={currentUser} />;
      case 'settings':
        return <SettingsPage userRole={currentUser.role} user={currentUser} setUser={setCurrentUser} />;
      default:
        return <DashboardPage userRole={currentUser.role} user={currentUser} />;
    }
  };

  if (!isAuthenticated) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar - Desktop Only */}
      {!isMobile && currentUser && (
        <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} onLogout={handleLogout} userRole={currentUser.role} user={currentUser} />
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Navbar - Mobile Only */}
        {isMobile && currentUser && (
          <Navbar currentPage={currentPage} onNavigate={setCurrentPage} onLogout={handleLogout} userRole={currentUser.role} user={currentUser} />
        )}

        {/* Header Bar - Desktop with Notifications */}
        {!isMobile && currentUser && (
          <HeaderBar user={currentUser} />
        )}

        {/* Page Content */}
        <main className="flex-1 overflow-auto">
          {renderPage()}
        </main>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
