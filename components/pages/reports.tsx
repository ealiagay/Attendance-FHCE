'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Download, Filter, BarChart3, Clock } from 'lucide-react';

interface AttendanceRecord {
  id: string;
  personnelName: string;
  personnelId: string;
  date: string;
  scheduledTime: string;
  biometricTime: string;
  status: 'ontime' | 'late' | 'absent' | 'justified';
  delay: number;
  career: string;
}

const mockRecords: AttendanceRecord[] = [
  {
    id: '1',
    personnelName: 'Juan Pérez López',
    personnelId: 'DOC-001',
    date: '2025-01-15',
    scheduledTime: '08:00',
    biometricTime: '08:05',
    status: 'late',
    delay: 5,
    career: 'Ingeniería en Sistemas',
  },
  {
    id: '2',
    personnelName: 'María García Rodríguez',
    personnelId: 'DOC-002',
    date: '2025-01-15',
    scheduledTime: '08:00',
    biometricTime: '07:58',
    status: 'ontime',
    delay: 0,
    career: 'Administración de Empresas',
  },
  {
    id: '3',
    personnelName: 'Carlos Martínez Silva',
    personnelId: 'DOC-003',
    date: '2025-01-15',
    scheduledTime: '09:00',
    biometricTime: '',
    status: 'absent',
    delay: 0,
    career: 'Derecho',
  },
];

export default function ReportsPage() {
  const [filterDate, setFilterDate] = useState('2025-01-15');
  const [filterCareer, setFilterCareer] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('');
  const [records] = useState<AttendanceRecord[]>(mockRecords);

  const filteredRecords = records.filter((record) => {
    if (filterDate && record.date !== filterDate) return false;
    if (filterCareer && record.career.toLowerCase() !== filterCareer.toLowerCase()) return false;
    if (filterStatus && record.status !== filterStatus) return false;
    return true;
  });

  const stats = {
    ontime: filteredRecords.filter((r) => r.status === 'ontime').length,
    late: filteredRecords.filter((r) => r.status === 'late').length,
    absent: filteredRecords.filter((r) => r.status === 'absent').length,
    justified: filteredRecords.filter((r) => r.status === 'justified').length,
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ontime':
        return 'bg-green-500 text-white';
      case 'late':
        return 'bg-orange-500 text-white';
      case 'absent':
        return 'bg-red-500 text-white';
      case 'justified':
        return 'bg-blue-500 text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'ontime':
        return 'A Tiempo';
      case 'late':
        return 'Retrasado';
      case 'absent':
        return 'Ausente';
      case 'justified':
        return 'Justificado';
      default:
        return status;
    }
  };

  return (
    <div className="p-6 md:p-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Centro de Reportes</h1>
          <p className="text-muted-foreground">
            Visualiza y descarga reportes de asistencia automática basada en datos biométricos
          </p>
        </div>
        <div className="flex gap-2">
          <Button className="bg-primary text-primary-foreground hover:bg-primary hover:opacity-90 flex items-center gap-2">
            <Download className="w-5 h-5" />
            Descargar PDF
          </Button>
          <Button variant="outline" className="bg-transparent border-border text-foreground flex items-center gap-2">
            <Download className="w-5 h-5" />
            Descargar Excel
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4 bg-card rounded-xl shadow-sm border-0">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm font-semibold">A Tiempo</p>
              <p className="text-2xl font-bold text-foreground">{stats.ontime}</p>
            </div>
            <div className="w-10 h-10 bg-green-500 bg-opacity-20 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-green-500" />
            </div>
          </div>
        </Card>

        <Card className="p-4 bg-card rounded-xl shadow-sm border-0">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm font-semibold">Retrasados</p>
              <p className="text-2xl font-bold text-foreground">{stats.late}</p>
            </div>
            <div className="w-10 h-10 bg-orange-500 bg-opacity-20 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-orange-500" />
            </div>
          </div>
        </Card>

        <Card className="p-4 bg-card rounded-xl shadow-sm border-0">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm font-semibold">Ausentes</p>
              <p className="text-2xl font-bold text-foreground">{stats.absent}</p>
            </div>
            <div className="w-10 h-10 bg-red-500 bg-opacity-20 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-red-500" />
            </div>
          </div>
        </Card>

        <Card className="p-4 bg-card rounded-xl shadow-sm border-0">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-muted-foreground text-sm font-semibold">Justificados</p>
              <p className="text-2xl font-bold text-foreground">{stats.justified}</p>
            </div>
            <div className="w-10 h-10 bg-blue-500 bg-opacity-20 rounded-lg flex items-center justify-center">
              <Clock className="w-6 h-6 text-blue-500" />
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-6 bg-card rounded-2xl shadow-sm border-0">
        <div className="flex items-center gap-2 mb-4">
          <Filter className="w-5 h-5 text-primary" />
          <h3 className="text-lg font-bold text-foreground">Filtros</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Fecha</label>
            <Input
              type="date"
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
              className="bg-background text-foreground border-border"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Carrera</label>
            <Input
              type="text"
              placeholder="Ingeniería en Sistemas"
              value={filterCareer}
              onChange={(e) => setFilterCareer(e.target.value)}
              className="bg-background text-foreground border-border"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-foreground mb-2">Estado</label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="w-full px-4 py-2 bg-background text-foreground border border-border rounded-lg"
            >
              <option value="">Todos</option>
              <option value="ontime">A Tiempo</option>
              <option value="late">Retrasado</option>
              <option value="absent">Ausente</option>
              <option value="justified">Justificado</option>
            </select>
          </div>
          <div className="flex items-end">
            <Button
              onClick={() => {
                setFilterDate('');
                setFilterCareer('');
                setFilterStatus('');
              }}
              variant="outline"
              className="w-full bg-transparent border-border text-foreground"
            >
              Limpiar Filtros
            </Button>
          </div>
        </div>
      </Card>

      {/* Attendance Table */}
      <Card className="bg-card rounded-2xl shadow-sm border-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted border-b border-border">
              <tr>
                <th className="px-6 py-4 text-left font-semibold text-foreground">Personal</th>
                <th className="px-6 py-4 text-left font-semibold text-foreground">Carrera</th>
                <th className="px-6 py-4 text-left font-semibold text-foreground">Hora Programada</th>
                <th className="px-6 py-4 text-left font-semibold text-foreground">Hora Biométrico</th>
                <th className="px-6 py-4 text-left font-semibold text-foreground">Retraso (min)</th>
                <th className="px-6 py-4 text-left font-semibold text-foreground">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredRecords.map((record) => (
                <tr key={record.id} className="hover:bg-muted transition-colors">
                  <td className="px-6 py-4">
                    <div>
                      <p className="font-semibold text-foreground">{record.personnelName}</p>
                      <p className="text-xs text-muted-foreground">{record.personnelId}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-foreground text-sm">{record.career}</td>
                  <td className="px-6 py-4 text-foreground font-mono text-sm">{record.scheduledTime}</td>
                  <td className="px-6 py-4 text-foreground font-mono text-sm">
                    {record.biometricTime || '—'}
                  </td>
                  <td className="px-6 py-4 text-foreground font-semibold">
                    {record.status === 'absent' ? '—' : `${record.delay}m`}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-block px-3 py-1 rounded-full font-semibold text-xs ${getStatusColor(record.status)}`}>
                      {getStatusLabel(record.status)}
                    </span>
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
