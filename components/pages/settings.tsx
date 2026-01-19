'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Settings as SettingsIcon, Bell, Lock, Shield } from 'lucide-react';

interface SettingsPageProps {
  userRole: 'admin' | 'personnel';
  user?: { email: string; name: string; role: 'admin' | 'personnel'; telegramLinked: boolean };
  setUser?: (user: any) => void;
}

interface AuditLog {
  id: number;
  date: string;
  user: string;
  action: string;
  ip: string;
}

const mockAuditLogs: AuditLog[] = [
  {
    id: 1,
    date: '2024-01-15 10:30:45',
    user: 'admin@umsa.edu.bo',
    action: 'EDITAR_ASISTENCIA',
    ip: '192.168.1.100',
  },
  {
    id: 2,
    date: '2024-01-15 09:45:20',
    user: 'secretaria@umsa.edu.bo',
    action: 'APROBAR_JUSTIFICATIVO',
    ip: '192.168.1.105',
  },
  {
    id: 3,
    date: '2024-01-15 08:15:10',
    user: 'admin@umsa.edu.bo',
    action: 'CREAR_ROL',
    ip: '192.168.1.100',
  },
  {
    id: 4,
    date: '2024-01-14 16:20:30',
    user: 'admin@umsa.edu.bo',
    action: 'CREAR_DOCENTE',
    ip: '192.168.1.100',
  },
];

export default function SettingsPage({ userRole, user, setUser }: SettingsPageProps) {
  const [loginAttempts, setLoginAttempts] = useState('3');
  const [toleranceTime, setToleranceTime] = useState('15');
  const [requireEmail, setRequireEmail] = useState(true);
  const [requireTelegram, setRequireTelegram] = useState(false);

  return (
    <div className="p-6 md:p-8 space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Configuración del Sistema</h1>
        <p className="text-muted-foreground">Ajusta los parámetros y configuraciones del sistema</p>
      </div>

      {/* System Configuration */}
      <div>
        <h2 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
          <SettingsIcon className="w-5 h-5" />
          Configuración del Sistema
        </h2>
        <Card className="p-6 bg-card rounded-2xl shadow-sm border-0 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Número de Intentos de Login
              </label>
              <p className="text-xs text-muted-foreground mb-2">
                Cantidad de intentos permitidos antes de bloquear la cuenta
              </p>
              <Input
                type="number"
                value={loginAttempts}
                onChange={(e) => setLoginAttempts(e.target.value)}
                min="1"
                max="10"
                className="bg-background text-foreground border-border"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-foreground mb-2">
                Tiempo de Tolerancia para Atrasos (minutos)
              </label>
              <p className="text-xs text-muted-foreground mb-2">
                Minutos permitidos de llegada tarde antes de registrar atraso
              </p>
              <Input
                type="number"
                value={toleranceTime}
                onChange={(e) => setToleranceTime(e.target.value)}
                min="0"
                max="60"
                className="bg-background text-foreground border-border"
              />
            </div>
          </div>

          <div className="border-t border-border pt-6">
            <h3 className="font-semibold text-foreground mb-4">Otra Configuración</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Nombre de la Institución
                </label>
                <Input
                  value="Facultad de Humanidades y Ciencias de la Educación"
                  readOnly
                  className="bg-background text-foreground border-border"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Email de Contacto</label>
                <Input
                  type="email"
                  value="admin@umsa.edu.bo"
                  readOnly
                  className="bg-background text-foreground border-border"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Teléfono</label>
                <Input
                  value="+591 XXXXXXXXX"
                  readOnly
                  className="bg-background text-foreground border-border"
                />
              </div>
            </div>
          </div>

          <Button className="bg-primary text-primary-foreground hover:bg-primary hover:opacity-90">
            Guardar Cambios
          </Button>
        </Card>
      </div>

      {/* Security Configuration */}
      <div>
        <h2 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
          <Lock className="w-5 h-5" />
          Seguridad
        </h2>
        <Card className="p-6 bg-card rounded-2xl shadow-sm border-0 space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-3">
              Duración de Sesión (minutos)
            </label>
            <Input type="number" defaultValue="120" className="bg-background text-foreground border-border" />
          </div>
          <div>
            <Button variant="outline" className="bg-transparent border-border text-foreground">
              Cambiar Contraseña
            </Button>
          </div>
        </Card>
      </div>

      {/* Notifications Configuration */}
      <div>
        <h2 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
          <Bell className="w-5 h-5" />
          Notificaciones
        </h2>
        <Card className="p-6 bg-card rounded-2xl shadow-sm border-0 space-y-4">
          <div className="flex items-center justify-between p-4 border border-border rounded-lg">
            <div>
              <p className="font-medium text-foreground">Notificaciones por Email</p>
              <p className="text-xs text-muted-foreground">Recibe alertas de asistencia por correo electrónico</p>
            </div>
            <input
              type="checkbox"
              checked={requireEmail}
              onChange={(e) => setRequireEmail(e.target.checked)}
              className="w-5 h-5 rounded border-border"
            />
          </div>

          <div className="flex items-center justify-between p-4 border border-border rounded-lg">
            <div>
              <p className="font-medium text-foreground">Notificaciones por Telegram</p>
              <p className="text-xs text-muted-foreground">Recibe alertas de asistencia por Telegram</p>
            </div>
            <input
              type="checkbox"
              checked={requireTelegram}
              onChange={(e) => setRequireTelegram(e.target.checked)}
              className="w-5 h-5 rounded border-border"
            />
          </div>

          <Button className="w-full bg-primary text-primary-foreground hover:bg-primary hover:opacity-90">
            Guardar Preferencias
          </Button>
        </Card>
      </div>

      {/* Roles and Permissions - Admin Only */}
      {userRole === 'admin' && (
        <div>
          <h2 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
            <Shield className="w-5 h-5" />
            Roles y Permisos
          </h2>
          <Card className="p-6 bg-card rounded-2xl shadow-sm border-0 space-y-4">
            <div>
              <h3 className="font-semibold text-foreground mb-4">Roles Disponibles</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { name: 'Administrador', permissions: ['Acceso total', 'Gestión de personal', 'Reportes'] },
                  { name: 'Docente', permissions: ['Ver asistencia', 'Enviar justificativos', 'Mi horario'] },
                  { name: 'Secretaria', permissions: ['Aprobar justificativos', 'Reportes básicos', 'Gestión de horarios'] },
                ].map((role) => (
                  <Card key={role.name} className="p-4 bg-secondary rounded-xl border border-border">
                    <h4 className="font-semibold text-foreground mb-2">{role.name}</h4>
                    <ul className="text-xs text-muted-foreground space-y-1 mb-4">
                      {role.permissions.map((perm) => (
                        <li key={perm} className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                          {perm}
                        </li>
                      ))}
                    </ul>
                    <Button size="sm" variant="outline" className="w-full bg-transparent border-border text-foreground">
                      Editar Permisos
                    </Button>
                  </Card>
                ))}
              </div>
            </div>

            <div className="border-t border-border pt-4 mt-4">
              <h3 className="font-semibold text-foreground mb-3">Crear Nuevo Rol</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <Input placeholder="Nombre del rol" className="bg-background text-foreground border-border" />
                <Input placeholder="Descripción" className="bg-background text-foreground border-border" />
              </div>
              <Button className="mt-3 bg-primary text-primary-foreground hover:bg-primary hover:opacity-90">
                Crear Rol
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* Audit Log - Hidden from UI but logic preserved */}
      {/* Audit log data is preserved for security but not visible in the interface */}
      {false && (
        <div>
          <h2 className="text-lg font-bold text-foreground mb-4">Bitácora de Eventos (Audit Log)</h2>
          <Card className="p-6 bg-card rounded-2xl shadow-sm border-0 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b-2 border-border">
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Fecha y Hora</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Usuario</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">Acción</th>
                    <th className="text-left py-3 px-4 font-semibold text-foreground">IP</th>
                  </tr>
                </thead>
                <tbody>
                  {mockAuditLogs.map((log) => (
                    <tr key={log.id} className="border-b border-border hover:bg-secondary transition-colors">
                      <td className="py-3 px-4 text-foreground">{log.date}</td>
                      <td className="py-3 px-4 text-foreground">{log.user}</td>
                      <td className="py-3 px-4">
                        <span className="inline-flex px-2 py-1 bg-secondary rounded text-foreground font-mono text-xs">
                          {log.action}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-muted-foreground font-mono">{log.ip}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-4 flex justify-center">
              <Button variant="outline" className="bg-transparent border-border text-foreground">
                Ver más eventos
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* System Information */}
      <div>
        <h2 className="text-lg font-bold text-foreground mb-4">Información del Sistema</h2>
        <Card className="p-6 bg-card rounded-2xl shadow-sm border-0 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="text-xs font-semibold text-muted-foreground mb-1">Versión</p>
            <p className="text-foreground font-semibold">1.0.0</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-muted-foreground mb-1">Última Actualización</p>
            <p className="text-foreground font-semibold">2024-01-15</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-muted-foreground mb-1">Estado del Sistema</p>
            <p className="text-status-complete font-semibold">Operativo</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-muted-foreground mb-1">Base de Datos</p>
            <p className="text-foreground font-semibold">Conectada</p>
          </div>
        </Card>
      </div>
    </div>
  );
}
