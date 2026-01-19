'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Check, X, Upload, Calendar as CalendarIcon } from 'lucide-react';

interface Justification {
  id: number;
  teacher: string;
  requestDate: string;
  dateRange: string;
  type: 'medical' | 'personal' | 'administrative';
  status: 'pending' | 'approved' | 'rejected';
  document?: string;
}

interface JustificationsPageProps {
  userRole: 'admin' | 'personnel';
  user?: { email: string; name: string; role: 'admin' | 'personnel' };
}

const mockJustifications: Justification[] = [
  {
    id: 1,
    teacher: 'Dr. Juan García López',
    requestDate: '2024-01-15',
    dateRange: '2024-01-16 - 2024-01-18',
    type: 'medical',
    status: 'pending',
  },
  {
    id: 2,
    teacher: 'Dra. María Rodríguez',
    requestDate: '2024-01-14',
    dateRange: '2024-01-15',
    type: 'personal',
    status: 'approved',
    document: 'solicitud_maria.pdf',
  },
];

const getTypeLabel = (type: string) => {
  switch (type) {
    case 'medical':
      return 'Médica';
    case 'personal':
      return 'Personal';
    case 'administrative':
      return 'Administrativa';
    default:
      return 'Desconocida';
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'approved':
      return 'bg-status-complete text-white';
    case 'pending':
      return 'bg-status-delay text-white';
    case 'rejected':
      return 'bg-status-absent text-white';
    default:
      return 'bg-muted text-foreground';
  }
};

const getStatusLabel = (status: string) => {
  switch (status) {
    case 'approved':
      return 'Aprobado';
    case 'pending':
      return 'Pendiente';
    case 'rejected':
      return 'Rechazado';
    default:
      return 'Desconocido';
  }
};

export default function JustificationsPage({ userRole, user }: JustificationsPageProps) {
  const [justifications, setJustifications] = useState<Justification[]>(mockJustifications);
  const [selectedJustification, setSelectedJustification] = useState<Justification | null>(null);
  const [showUploadForm, setShowUploadForm] = useState(false);

  const handleApprove = (id: number) => {
    setJustifications(
      justifications.map((j) =>
        j.id === id ? { ...j, status: 'approved' as const } : j
      )
    );
    setSelectedJustification(null);
  };

  const handleReject = (id: number) => {
    setJustifications(
      justifications.map((j) =>
        j.id === id ? { ...j, status: 'rejected' as const } : j
      )
    );
    setSelectedJustification(null);
  };

  return (
    <div className="p-6 md:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            {userRole === 'admin' ? 'Justificaciones y Feriados' : 'Mis Justificativos'}
          </h1>
          <p className="text-muted-foreground">
            {userRole === 'admin'
              ? 'Gestiona solicitudes de justificación y configuración de feriados'
              : 'Carga y monitorea tus documentos de justificación'}
          </p>
        </div>
        {userRole === 'personnel' && (
          <Button
            onClick={() => setShowUploadForm(!showUploadForm)}
            className="bg-primary text-primary-foreground hover:bg-primary hover:opacity-90 self-start flex items-center gap-2"
          >
            <Upload className="w-5 h-5" />
            Subir Justificativo
          </Button>
        )}
      </div>

      {/* Personnel Upload Form */}
      {userRole === 'personnel' && showUploadForm && (
        <Card className="p-6 bg-card rounded-2xl shadow-sm border-0">
          <h2 className="text-lg font-bold text-foreground mb-4">Subir Nuevo Justificativo</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-foreground mb-2">Rango de Fechas</label>
              <div className="flex gap-2">
                <Input type="date" placeholder="Desde" className="flex-1 bg-background text-foreground border-border" />
                <Input type="date" placeholder="Hasta" className="flex-1 bg-background text-foreground border-border" />
              </div>
            </div>
            <select className="px-4 py-2 bg-background text-foreground border border-border rounded-lg">
              <option>Selecciona tipo de justificativo</option>
              <option>Médica</option>
              <option>Personal</option>
              <option>Administrativa</option>
            </select>
            <div className="border-2 border-dashed border-border rounded-lg p-4 flex items-center justify-center cursor-pointer hover:bg-muted transition-colors">
              <div className="text-center">
                <Upload className="w-6 h-6 text-primary mx-auto mb-2" />
                <p className="text-sm text-foreground font-semibold">Arrastra o clic para subir documento</p>
                <p className="text-xs text-muted-foreground">PDF, DOC, DOCX (máx. 5MB)</p>
              </div>
            </div>
          </div>
          <div className="flex gap-3 mt-6">
            <Button className="bg-primary text-primary-foreground hover:bg-primary hover:opacity-90">
              Enviar Solicitud
            </Button>
            <Button
              onClick={() => setShowUploadForm(false)}
              variant="outline"
              className="bg-transparent border-border text-foreground"
            >
              Cancelar
            </Button>
          </div>
        </Card>
      )}

      {/* Two Column Layout - Admin Only */}
      {userRole === 'admin' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Justifications Table */}
          <div className="lg:col-span-2">
            <h2 className="text-lg font-bold text-foreground mb-4">Solicitudes de Justificativos</h2>
            <Card className="p-6 bg-card rounded-2xl shadow-sm border-0 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b-2 border-border">
                      <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">Docente</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">Fecha Solicitud</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">Rango de Fechas</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">Tipo</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">Estado</th>
                      <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {justifications.map((justif) => (
                      <tr
                        key={justif.id}
                        onClick={() => setSelectedJustification(justif)}
                        className={`border-b border-border hover:bg-secondary transition-colors cursor-pointer ${
                          selectedJustification?.id === justif.id ? 'bg-secondary' : ''
                        }`}
                      >
                        <td className="py-4 px-4 text-foreground text-sm">{justif.teacher}</td>
                        <td className="py-4 px-4 text-muted-foreground text-sm">{justif.requestDate}</td>
                        <td className="py-4 px-4 text-muted-foreground text-sm">{justif.dateRange}</td>
                        <td className="py-4 px-4 text-muted-foreground text-sm">{getTypeLabel(justif.type)}</td>
                        <td className="py-4 px-4">
                          <span
                            className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold ${getStatusColor(
                              justif.status
                            )}`}
                          >
                            {getStatusLabel(justif.status)}
                          </span>
                        </td>
                        <td className="py-4 px-4">
                          <button className="text-primary hover:underline text-xs font-medium">Ver</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>

          {/* Details Panel */}
          <div>
            <h2 className="text-lg font-bold text-foreground mb-4">Detalles</h2>
            {selectedJustification ? (
              <Card className="p-6 bg-card rounded-2xl shadow-sm border-0 space-y-4">
                <div>
                  <p className="text-xs font-semibold text-muted-foreground mb-1">DOCENTE</p>
                  <p className="text-foreground font-semibold">{selectedJustification.teacher}</p>
                </div>

                <div className="border-t border-border pt-4">
                  <p className="text-xs font-semibold text-muted-foreground mb-1">RANGO DE FECHAS</p>
                  <p className="text-foreground font-semibold">{selectedJustification.dateRange}</p>
                </div>

                <div className="border-t border-border pt-4">
                  <p className="text-xs font-semibold text-muted-foreground mb-1">TIPO</p>
                  <p className="text-foreground font-semibold">{getTypeLabel(selectedJustification.type)}</p>
                </div>

                <div className="border-t border-border pt-4">
                  <p className="text-xs font-semibold text-muted-foreground mb-2">DOCUMENTO</p>
                  {selectedJustification.document ? (
                    <div className="flex items-center gap-2 p-3 bg-secondary rounded-lg border border-border">
                      <Upload className="w-4 h-4 text-primary" />
                      <span className="text-sm text-foreground">{selectedJustification.document}</span>
                    </div>
                  ) : (
                    <p className="text-xs text-muted-foreground">Sin documento adjunto</p>
                  )}
                </div>

                {selectedJustification.status === 'pending' && (
                  <>
                    <div className="border-t border-border pt-4">
                      <label className="block text-xs font-semibold text-muted-foreground mb-2">OBSERVACIONES</label>
                      <textarea
                        placeholder="Agregar observaciones..."
                        className="w-full px-3 py-2 border-2 border-border rounded-lg bg-background text-foreground text-sm"
                        rows={3}
                      />
                    </div>

                    <div className="flex gap-2 pt-4 border-t border-border">
                      <Button
                        onClick={() => handleApprove(selectedJustification.id)}
                        className="flex-1 bg-status-complete text-white hover:bg-status-complete hover:opacity-90 flex items-center gap-2"
                      >
                        <Check className="w-4 h-4" />
                        Aprobar
                      </Button>
                      <Button
                        onClick={() => handleReject(selectedJustification.id)}
                        className="flex-1 bg-status-absent text-white hover:bg-status-absent hover:opacity-90 flex items-center gap-2"
                      >
                        <X className="w-4 h-4" />
                        Rechazar
                      </Button>
                    </div>
                  </>
                )}
              </Card>
            ) : (
              <Card className="p-6 bg-card rounded-2xl shadow-sm border-0">
                <p className="text-center text-muted-foreground">Selecciona una solicitud para ver los detalles</p>
              </Card>
            )}
          </div>
        </div>
      )}

      {/* Personnel View - Show their justifications */}
      {userRole === 'personnel' && (
        <Card className="p-6 bg-card rounded-2xl shadow-sm border-0 overflow-hidden">
          <h2 className="text-lg font-bold text-foreground mb-4">Mis Solicitudes</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-border">
                  <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">Rango de Fechas</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">Tipo</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">Fecha Solicitud</th>
                  <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">Estado</th>
                </tr>
              </thead>
              <tbody>
                {justifications.map((justif) => (
                  <tr key={justif.id} className="border-b border-border hover:bg-secondary transition-colors">
                    <td className="py-4 px-4 text-foreground text-sm">{justif.dateRange}</td>
                    <td className="py-4 px-4 text-muted-foreground text-sm">{getTypeLabel(justif.type)}</td>
                    <td className="py-4 px-4 text-muted-foreground text-sm">{justif.requestDate}</td>
                    <td className="py-4 px-4">
                      <span
                        className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold ${getStatusColor(
                          justif.status
                        )}`}
                      >
                        {getStatusLabel(justif.status)}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}
    </div>
  );
}
