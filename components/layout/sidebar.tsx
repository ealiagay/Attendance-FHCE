'use client';

import { LayoutDashboard, Users, BarChart3, FileText, Settings, LogOut, Goal as Owl, Calendar, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface SidebarProps {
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
  { id: 'schedules', label: 'Horarios', icon: Calendar },
  { id: 'settings', label: 'Configuración', icon: Settings },
];

const personnelNavigationItems = [
  { id: 'dashboard', label: 'Mis Marcas', icon: BarChart3 },
  { id: 'schedules', label: 'Mis Horarios', icon: Calendar },
  { id: 'justifications', label: 'Mis Justificativos', icon: FileText },
];

export default function Sidebar({ currentPage, onNavigate, onLogout, userRole, user }: SidebarProps) {
  const navigationItems = userRole === 'admin' ? adminNavigationItems : personnelNavigationItems;
  const onSwitchRole = (role: 'admin' | 'personnel') => {
    // Implement role switching logic here
  };

  return (
    <aside className="w-64 bg-sidebar text-sidebar-foreground flex flex-col shadow-lg">
      {/* Logo and Branding */}
      <div className="p-6 border-b border-sidebar-border flex items-center gap-3">
        <div className="w-10 h-10 bg-sidebar-primary rounded-lg flex items-center justify-center">
          <Owl className="w-6 h-6 text-sidebar-primary-foreground" />
        </div>
        <div className="flex-1">
          <h1 className="text-sm font-bold text-sidebar-primary-foreground">UMSA</h1>
          <p className="text-xs text-sidebar-accent-foreground opacity-75">Gestión de Asistencia</p>
        </div>
      </div>



      {/* Navigation Menu */}
      <nav className="flex-1 px-4 py-6 space-y-2">
        {navigationItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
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
      </nav>

      {/* Logout Button */}
      <div className="p-4 border-t border-sidebar-border">
        <Button
          onClick={onLogout}
          variant="outline"
          className="w-full flex items-center justify-center gap-2 bg-transparent border-sidebar-border text-sidebar-foreground hover:bg-red-600 hover:text-white hover:border-red-600"
        >
          <LogOut className="w-4 h-4" />
          <span>Cerrar Sesión</span>
        </Button>
      </div>
    </aside>
  );
}
