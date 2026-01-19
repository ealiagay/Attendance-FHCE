'use client';

import { useState } from 'react';
import { Menu, X, LayoutDashboard, Users, BarChart3, FileText, Settings, LogOut, Goal as Owl } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: any) => void;
  onLogout: () => void;
  userRole: 'admin' | 'personnel';
  user?: { email: string; name: string; role: 'admin' | 'personnel' };
}

const adminNavigationItems = [
  { id: 'dashboard', label: 'Panel Principal', icon: LayoutDashboard },
  { id: 'personnel', label: 'Personal', icon: Users },
  { id: 'reports', label: 'Reportes', icon: BarChart3 },
  { id: 'justifications', label: 'Justificativos', icon: FileText },
  { id: 'schedules', label: 'Horarios', icon: Settings },
];

const personnelNavigationItems = [
  { id: 'dashboard', label: 'Mis Marcas', icon: BarChart3 },
  { id: 'schedules', label: 'Mis Horarios', icon: Settings },
  { id: 'justifications', label: 'Mis Justificativos', icon: FileText },
];

export default function Navbar({ currentPage, onNavigate, onLogout, userRole, user }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const navigationItems = userRole === 'admin' ? adminNavigationItems : personnelNavigationItems;

  const handleNavigate = (page: string) => {
    onNavigate(page);
    setIsOpen(false);
  };

  return (
    <>
      {/* Top Navigation Bar */}
      <nav className="bg-sidebar text-sidebar-foreground px-4 py-3 flex items-center justify-between shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-sidebar-primary rounded-lg flex items-center justify-center">
            <Owl className="w-5 h-5 text-sidebar-primary-foreground" />
          </div>
          <h1 className="font-bold text-sm">UMSA</h1>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-2 hover:bg-sidebar-primary hover:bg-opacity-20 rounded-lg transition-colors"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="bg-sidebar text-sidebar-foreground border-b border-sidebar-border px-4 py-4 space-y-2 absolute top-14 left-0 right-0 z-50">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;

            return (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all ${
                  isActive
                    ? 'bg-sidebar-primary text-sidebar-primary-foreground font-semibold'
                    : 'text-sidebar-foreground hover:bg-sidebar-primary hover:bg-opacity-20'
                }`}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm">{item.label}</span>
              </button>
            );
          })}

          <div className="pt-2 border-t border-sidebar-border">
            <Button
              onClick={onLogout}
              variant="outline"
              className="w-full flex items-center justify-center gap-2 bg-transparent border-sidebar-border text-sidebar-foreground hover:bg-red-600 hover:text-white hover:border-red-600"
            >
              <LogOut className="w-4 h-4" />
              <span>Cerrar Sesión</span>
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
