'use client';

import { Card } from '@/components/ui/card';
import { CheckCircle2, AlertCircle, Clock, Users } from 'lucide-react';
import Calendar from '@/components/dashboard/calendar';
import AttendanceTable from '@/components/dashboard/attendance-table';

interface DashboardPageProps {
  userRole: 'admin' | 'personnel';
  user?: { email: string; name: string; role: 'admin' | 'personnel' };
}

export default function DashboardPage({ userRole, user }: DashboardPageProps) {
  // KPI Data
  const kpiData = [
    {
      id: 1,
      title: 'Asistencias Hoy',
      value: '42',
      icon: CheckCircle2,
      color: 'bg-status-complete',
      light: 'bg-green-50',
    },
    {
      id: 2,
      title: 'Atrasos Detectados',
      value: '8',
      icon: AlertCircle,
      color: 'bg-status-delay',
      light: 'bg-orange-50',
    },
    {
      id: 3,
      title: 'Justificativos Pendientes',
      value: '5',
      icon: Clock,
      color: 'bg-status-justified',
      light: 'bg-blue-50',
    },
    {
      id: 4,
      title: 'Docentes Activos',
      value: '23',
      icon: Users,
      color: 'bg-primary',
      light: 'bg-blue-50',
    },
  ];

  return (
    <div className="p-6 md:p-8 space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Panel Principal</h1>
        <p className="text-muted-foreground">
          Resumen general del sistema de gestión de asistencia
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {kpiData.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Card
              key={kpi.id}
              className="p-6 bg-card rounded-2xl shadow-sm hover:shadow-md transition-shadow border-0"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-sm font-medium text-muted-foreground mb-2">{kpi.title}</p>
                  <p className="text-3xl font-bold text-foreground">{kpi.value}</p>
                </div>
                <div className={`${kpi.light} p-3 rounded-xl`}>
                  <Icon className={`w-6 h-6 ${kpi.color.replace('bg-', 'text-')}`} />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Calendar Section */}
      <div>
        <h2 className="text-xl font-bold text-foreground mb-4">Calendario Académico</h2>
        <Card className="p-6 bg-card rounded-2xl shadow-sm border-0">
          <Calendar />
        </Card>
      </div>

      {/* Recent Attendance Table */}
      <div>
        <h2 className="text-xl font-bold text-foreground mb-4">Últimas Asistencias</h2>
        <Card className="p-6 bg-card rounded-2xl shadow-sm border-0 overflow-hidden">
          <AttendanceTable />
        </Card>
      </div>
    </div>
  );
}
