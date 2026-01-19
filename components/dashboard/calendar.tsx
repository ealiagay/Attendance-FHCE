'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CalendarDay {
  date: number;
  isCurrentMonth: boolean;
  isToday: boolean;
  status: 'complete' | 'delay' | 'absent' | 'holiday' | 'none';
  count?: number;
}

export default function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date(2024, 0, 1));

  const getDaysInMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (date: Date) => {
    return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
  };

  const monthDays = getDaysInMonth(currentDate);
  const firstDay = getFirstDayOfMonth(currentDate);
  const prevMonthDays = getDaysInMonth(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));

  const calendarDays: CalendarDay[] = [];

  // Previous month days
  for (let i = firstDay - 1; i >= 0; i--) {
    calendarDays.push({
      date: prevMonthDays - i,
      isCurrentMonth: false,
      isToday: false,
      status: 'none',
    });
  }

  // Current month days
  for (let i = 1; i <= monthDays; i++) {
    const today = new Date();
    const isToday =
      i === today.getDate() &&
      currentDate.getMonth() === today.getMonth() &&
      currentDate.getFullYear() === today.getFullYear();

    let status: 'complete' | 'delay' | 'absent' | 'holiday' | 'none' = 'none';
    let count = 0;

    // Mock data - random status for demonstration
    const random = Math.random();
    if (i % 7 === 0) {
      status = 'holiday';
    } else if (random < 0.6) {
      status = 'complete';
      count = Math.floor(Math.random() * 30) + 15;
    } else if (random < 0.8) {
      status = 'delay';
      count = Math.floor(Math.random() * 8);
    } else {
      status = 'absent';
      count = Math.floor(Math.random() * 3);
    }

    calendarDays.push({
      date: i,
      isCurrentMonth: true,
      isToday,
      status,
      count,
    });
  }

  // Next month days
  const remainingDays = 42 - calendarDays.length;
  for (let i = 1; i <= remainingDays; i++) {
    calendarDays.push({
      date: i,
      isCurrentMonth: false,
      isToday: false,
      status: 'none',
    });
  }

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  const monthName = currentDate.toLocaleString('es-ES', { month: 'long', year: 'numeric' });
  const weekDays = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sab', 'Dom'];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'complete':
        return 'bg-status-complete';
      case 'delay':
        return 'bg-status-delay';
      case 'absent':
        return 'bg-status-absent';
      case 'holiday':
        return 'bg-muted';
      default:
        return '';
    }
  };

  const getStatusBorder = (status: string) => {
    switch (status) {
      case 'complete':
        return 'border-status-complete';
      case 'delay':
        return 'border-status-delay';
      case 'absent':
        return 'border-status-absent';
      case 'holiday':
        return 'border-muted-foreground';
      default:
        return 'border-border';
    }
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-foreground capitalize">{monthName}</h3>
        <div className="flex gap-2">
          <Button
            onClick={handlePrevMonth}
            variant="outline"
            size="sm"
            className="bg-transparent border-border"
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>
          <Button
            onClick={handleNextMonth}
            variant="outline"
            size="sm"
            className="bg-transparent border-border"
          >
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Weekday Headers */}
      <div className="grid grid-cols-7 gap-2 mb-2">
        {weekDays.map((day) => (
          <div key={day} className="aspect-square flex items-center justify-center">
            <p className="text-sm font-semibold text-muted-foreground">{day}</p>
          </div>
        ))}
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-2">
        {calendarDays.map((day, idx) => (
          <div
            key={idx}
            className={`aspect-square flex flex-col items-center justify-center rounded-lg border-2 cursor-pointer transition-all hover:shadow-sm ${
              day.isCurrentMonth ? 'bg-card' : 'bg-muted opacity-50'
            } ${getStatusBorder(day.status)} ${day.isToday ? 'ring-2 ring-primary ring-offset-1' : ''}`}
          >
            <p className={`text-sm font-semibold ${day.isCurrentMonth ? 'text-foreground' : 'text-muted-foreground'}`}>
              {day.date}
            </p>
            {day.isCurrentMonth && day.status !== 'none' && day.count !== undefined && (
              <p className="text-xs font-medium text-muted-foreground">{day.count}</p>
            )}
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3 pt-4 border-t border-border">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-status-complete"></div>
          <span className="text-xs text-muted-foreground">Completos</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-status-delay"></div>
          <span className="text-xs text-muted-foreground">Atrasos</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-status-absent"></div>
          <span className="text-xs text-muted-foreground">Faltas</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-muted border border-muted-foreground"></div>
          <span className="text-xs text-muted-foreground">Feriados</span>
        </div>
      </div>
    </div>
  );
}
