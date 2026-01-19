'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Calendar as CalendarIcon, Filter } from 'lucide-react';

interface Attendance {
  id: number;
  date: string;
  teacher: string;
  schedule: string;
  difference: number;
  status: 'complete' | 'delay' | 'absent';
}

const mockAttendance: Attendance[] = [
  {
    id: 1,
    date: '2024-01-15',
    teacher: 'Dr. Juan García López',
    schedule: '09:00 - 10:30',
    difference: 0,
    status: 'complete',
  },
  {
    id: 2,
    date: '2024-01-15',
    teacher: 'Dra. María Rodríguez',
    schedule: '10:30 - 12:00',
    difference: 12,
    status: 'delay',
  },
  {
    id: 3,
    date: '2024-01-15',
    teacher: 'Prof. Carlos Mendoza',
    schedule: '14:00 - 15:30',
    difference: -1,
    status: 'absent',
  },
  {
    id: 4,
    date: '2024-01-14',
    teacher: 'Dra. Rosa Martínez',
    schedule: '09:00 - 10:30',
    difference: 5,
    status: 'delay',
  },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'complete':
      return 'bg-status-complete text-white';
    case 'delay':
      return 'bg-status-delay text-white';
    case 'absent':
      return 'bg-status-absent text-white';
    default:
      return 'bg-muted text-foreground';
  }
};

const getStatusLabel = (status: string) => {
  switch (status) {
    case 'complete':
      return 'Completo';
    case 'delay':
      return 'Atraso';
    case 'absent':
      return 'Falta';
    default:
      return 'Desconocido';
  }
};

export default function AttendancePage() {
  const [attendance, setAttendance] = useState<Attendance[]>(mockAttendance);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const filteredAttendance = attendance.filter((record) => {
    const matchesSearch =
      record.teacher.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.date.includes(searchTerm);
    const matchesStatus = filterStatus === 'all' || record.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-6 md:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Control de Asistencia</h1>
        <p className="text-muted-foreground">Registro detallado de asistencias y horarios</p>
      </div>

      {/* Schedules Section */}
      <div>
        <h2 className="text-xl font-bold text-foreground mb-4">Gestión de Horarios</h2>
        <Card className="p-6 bg-card rounded-2xl shadow-sm border-0">
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Docente</label>
                <Input placeholder="Seleccionar docente" className="bg-background text-foreground border-border" />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Carrera</label>
                <Input placeholder="Seleccionar carrera" className="bg-background text-foreground border-border" />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Hora de Inicio</label>
                <Input type="time" className="bg-background text-foreground border-border" />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Hora de Fin</label>
                <Input type="time" className="bg-background text-foreground border-border" />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Estado</label>
                <select className="w-full px-3 py-2 border-2 border-border rounded-lg bg-background text-foreground">
                  <option>Activo</option>
                  <option>Inactivo</option>
                </select>
              </div>
            </div>
            <Button className="bg-primary text-primary-foreground hover:bg-primary hover:opacity-90">
              Guardar Horario
            </Button>
          </div>
        </Card>
      </div>

      {/* Search and Filters */}
      <Card className="p-4 bg-card rounded-2xl shadow-sm border-0">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Buscar por docente o fecha..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-background text-foreground border-border"
            />
          </div>
          <div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full px-3 py-2 border-2 border-border rounded-lg bg-background text-foreground"
            >
              <option value="all">Todos los estados</option>
              <option value="complete">Completo</option>
              <option value="delay">Atraso</option>
              <option value="absent">Falta</option>
            </select>
          </div>
          <Button variant="outline" className="bg-transparent border-border text-foreground flex items-center gap-2">
            <CalendarIcon className="w-4 h-4" />
            Rango de fechas
          </Button>
        </div>
      </Card>

      {/* Attendance Table */}
      <Card className="p-6 bg-card rounded-2xl shadow-sm border-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-border">
                <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">Fecha</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">Docente</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">Horario</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">Min. Diferencia</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">Estado</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredAttendance.map((record) => (
                <tr key={record.id} className={`border-b border-border hover:bg-secondary transition-colors`}>
                  <td className="py-4 px-4 text-foreground text-sm font-medium">{record.date}</td>
                  <td className="py-4 px-4 text-foreground text-sm">{record.teacher}</td>
                  <td className="py-4 px-4 text-muted-foreground text-sm">{record.schedule}</td>
                  <td className="py-4 px-4 text-muted-foreground text-sm">
                    {record.difference > 0 ? '+' : ''}
                    {record.difference}
                  </td>
                  <td className="py-4 px-4">
                    <span
                      className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold ${getStatusColor(
                        record.status
                      )}`}
                    >
                      {getStatusLabel(record.status)}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <Button
                      size="sm"
                      variant="outline"
                      className="bg-transparent border-border text-foreground hover:bg-secondary text-xs"
                    >
                      Editar
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
