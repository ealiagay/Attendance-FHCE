'use client';

const attendanceData = [
  {
    id: 1,
    teacher: 'Dr. Juan García López',
    major: 'Filología',
    time: '09:15',
    status: 'complete',
    statusLabel: 'Completo',
  },
  {
    id: 2,
    teacher: 'Dra. María Rodríguez',
    major: 'Psicología',
    time: '09:45',
    status: 'delay',
    statusLabel: 'Atraso',
  },
  {
    id: 3,
    teacher: 'Prof. Carlos Mendoza',
    major: 'Pedagogía',
    time: '10:02',
    status: 'delay',
    statusLabel: 'Atraso',
  },
  {
    id: 4,
    teacher: 'Dra. Rosa Martínez',
    major: 'Historia',
    time: '-',
    status: 'absent',
    statusLabel: 'Falta',
  },
  {
    id: 5,
    teacher: 'Prof. Luis Fernández',
    major: 'Literatura',
    time: '09:00',
    status: 'complete',
    statusLabel: 'Completo',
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
    case 'justified':
      return 'bg-status-justified text-white';
    default:
      return 'bg-muted text-foreground';
  }
};

export default function AttendanceTable() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b-2 border-border">
            <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">Docente</th>
            <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">Carrera</th>
            <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">Hora</th>
            <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">Estado</th>
          </tr>
        </thead>
        <tbody>
          {attendanceData.map((row, idx) => (
            <tr
              key={row.id}
              className={`border-b border-border hover:bg-secondary transition-colors ${
                idx % 2 === 0 ? '' : 'bg-muted opacity-30'
              }`}
            >
              <td className="py-4 px-4 text-foreground text-sm">{row.teacher}</td>
              <td className="py-4 px-4 text-muted-foreground text-sm">{row.major}</td>
              <td className="py-4 px-4 text-muted-foreground text-sm font-medium">{row.time}</td>
              <td className="py-4 px-4">
                <span
                  className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold ${getStatusColor(
                    row.status
                  )}`}
                >
                  {row.statusLabel}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
