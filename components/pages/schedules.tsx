'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, Edit2, Trash2, Calendar } from 'lucide-react';

interface TimeBlock {
  id: string;
  startTime: string;
  endTime: string;
  days: string[];
}

interface PersonalSchedule {
  id: string;
  name: string;
  position: string;
  timeBlocks: TimeBlock[];
  effectiveFrom: string;
  effectiveTo: string;
}

interface Holiday {
  id: string;
  name: string;
  date: string;
  isRecurring: boolean;
  recurringType?: 'Anual' | 'Mensual' | 'Semanal';
}

interface SchedulesPageProps {
  user?: { email: string; name: string; role: 'admin' | 'personnel' };
}

const mockSchedules: PersonalSchedule[] = [
  {
    id: '1',
    name: 'Juan Pérez López',
    position: 'Docente',
    timeBlocks: [
      {
        id: 'tb-1',
        startTime: '08:00',
        endTime: '10:00',
        days: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'],
      },
      {
        id: 'tb-2',
        startTime: '14:00',
        endTime: '16:00',
        days: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'],
      },
    ],
    effectiveFrom: '2025-01-01',
    effectiveTo: '2025-06-30',
  },
  {
    id: '2',
    name: 'María García Rodríguez',
    position: 'Docente',
    timeBlocks: [
      {
        id: 'tb-3',
        startTime: '09:00',
        endTime: '13:00',
        days: ['Lunes', 'Miércoles', 'Viernes'],
      },
    ],
    effectiveFrom: '2025-01-01',
    effectiveTo: '2025-06-30',
  },
];

const mockHolidays: Holiday[] = [
  { id: '1', name: 'Año Nuevo', date: '2025-01-01', isRecurring: true, recurringType: 'Anual' },
  { id: '2', name: 'Día de la Raza', date: '2025-10-12', isRecurring: true, recurringType: 'Anual' },
  { id: '3', name: 'Carnaval 2025', date: '2025-02-13', isRecurring: false },
];

export default function SchedulesPage({ user }: SchedulesPageProps) {
  const [schedules, setSchedules] = useState<PersonalSchedule[]>(mockSchedules);
  const [holidays, setHolidays] = useState<Holiday[]>(mockHolidays);
  const [activeTab, setActiveTab] = useState<'schedules' | 'holidays'>('schedules');
  const isPersonal = user?.role === 'personnel';
  const filteredSchedules = isPersonal
    ? schedules.filter((s) => s.name === user?.name)
    : schedules;

  const days = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];

  return (
    <div className="p-6 md:p-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            {isPersonal ? 'Mis Horarios' : 'Gestión de Horarios'}
          </h1>
          <p className="text-muted-foreground">
            {isPersonal
              ? 'Visualiza tus bloques de tiempo y días laborales'
              : 'Asigna múltiples turnos y bloques de tiempo para el personal'}
          </p>
        </div>
        {!isPersonal && (
          <Button className="bg-primary text-primary-foreground hover:bg-primary hover:opacity-90 flex items-center gap-2 self-start">
            <Plus className="w-5 h-5" />
            Agregar Horario
          </Button>
        )}
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b border-border">
        <button
          onClick={() => setActiveTab('schedules')}
          className={`px-4 py-2 font-semibold text-sm transition-colors ${
            activeTab === 'schedules'
              ? 'text-primary border-b-2 border-primary'
              : 'text-muted-foreground hover:text-foreground'
          }`}
        >
          Horarios del Personal
        </button>
        {!isPersonal && (
          <button
            onClick={() => setActiveTab('holidays')}
            className={`px-4 py-2 font-semibold text-sm transition-colors ${
              activeTab === 'holidays'
                ? 'text-primary border-b-2 border-primary'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Feriados y No Laborales
          </button>
        )}
      </div>

      {/* Schedules Tab */}
      {activeTab === 'schedules' && (
        <div className="space-y-4">
          {filteredSchedules.map((schedule) => (
            <Card key={schedule.id} className="p-6 bg-card rounded-2xl shadow-sm border-0">
              {/* Header */}
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6 pb-6 border-b border-border">
                <div>
                  <h3 className="text-lg font-bold text-foreground">{schedule.name}</h3>
                  <p className="text-sm text-muted-foreground">{schedule.position}</p>
                  <p className="text-xs text-muted-foreground mt-2">
                    Vigente: {schedule.effectiveFrom} al {schedule.effectiveTo}
                  </p>
                </div>
                {!isPersonal && (
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="bg-transparent border-border text-foreground flex items-center gap-2">
                      <Edit2 className="w-4 h-4" />
                      Editar
                    </Button>
                    <Button size="sm" variant="outline" className="bg-transparent border-destructive text-destructive hover:bg-destructive hover:text-white flex items-center gap-2">
                      <Trash2 className="w-4 h-4" />
                      Eliminar
                    </Button>
                  </div>
                )}
              </div>

              {/* Time Blocks Grid */}
              <div className="space-y-4">
                <p className="text-sm font-semibold text-foreground">Bloques de Tiempo</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {schedule.timeBlocks.map((block) => (
                    <div key={block.id} className="p-4 bg-secondary rounded-xl border border-border">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 bg-primary rounded-full"></div>
                          <span className="font-bold text-foreground">
                            {block.startTime} - {block.endTime}
                          </span>
                        </div>
                        <span className="text-xs font-semibold bg-primary bg-opacity-20 text-primary px-2 py-1 rounded">
                          {(parseInt(block.endTime) - parseInt(block.startTime)) * 60} min
                        </span>
                      </div>
                      <div className="space-y-2">
                        <p className="text-xs font-semibold text-muted-foreground">Días Válidos:</p>
                        <div className="flex flex-wrap gap-1">
                          {days.map((day) => (
                            <span
                              key={day}
                              className={`px-2 py-1 rounded text-xs font-semibold transition-colors ${
                                block.days.includes(day)
                                  ? 'bg-primary text-primary-foreground'
                                  : 'bg-muted text-muted-foreground'
                              }`}
                            >
                              {day.substring(0, 3)}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Time Block Summary */}
              <div className="mt-6 pt-6 border-t border-border">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {schedule.timeBlocks.map((block, idx) => (
                    <div key={idx} className="text-center">
                      <p className="text-xs text-muted-foreground font-semibold mb-1">Bloque {idx + 1}</p>
                      <p className="text-sm font-bold text-foreground">{block.startTime}</p>
                      <p className="text-xs text-muted-foreground">a {block.endTime}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Holidays Tab */}
      {activeTab === 'holidays' && !isPersonal && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <Button className="bg-primary text-primary-foreground hover:bg-primary hover:opacity-90 flex items-center gap-2">
              <Plus className="w-5 h-5" />
              Agregar Feriado
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {holidays.map((holiday) => (
              <Card key={holiday.id} className="p-4 bg-card rounded-xl shadow-sm border-0">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="font-bold text-foreground mb-1">{holiday.name}</h4>
                    <p className="text-sm text-muted-foreground flex items-center gap-2 mb-2">
                      <Calendar className="w-4 h-4" />
                      {holiday.date}
                    </p>
                    {holiday.isRecurring && (
                      <span className="inline-block px-2 py-1 bg-primary bg-opacity-20 text-primary text-xs font-semibold rounded">
                        {holiday.recurringType}
                      </span>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline" className="bg-transparent border-border text-foreground">
                      <Edit2 className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="outline" className="bg-transparent border-destructive text-destructive hover:bg-destructive hover:text-white">
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
