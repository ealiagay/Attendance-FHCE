'use client';

import { useState } from 'react';
import { useTheme } from '@/context/theme-context';
import { Bell, X, Send, MessageCircle, Moon, Sun, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

interface HeaderBarProps {
  user?: { email: string; name: string; role: 'admin' | 'personnel'; telegramLinked: boolean };
}

interface Notification {
  id: number;
  type: 'absence' | 'justification' | 'schedule' | 'system';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}

const mockNotifications: Notification[] = [
  {
    id: 1,
    type: 'absence',
    title: 'Ausencia Registrada',
    message: 'Se ha registrado una ausencia para el 15 de enero.',
    timestamp: '10 minutos',
    read: false,
  },
  {
    id: 2,
    type: 'justification',
    title: 'Justificativo Aprobado',
    message: 'Tu justificativo del 14 de enero ha sido aprobado.',
    timestamp: '1 hora',
    read: false,
  },
  {
    id: 3,
    type: 'schedule',
    title: 'Cambio de Horario',
    message: 'Tu horario ha sido actualizado. Nuevo turno: 8:00 AM - 4:00 PM',
    timestamp: '3 horas',
    read: true,
  },
];

export default function HeaderBar({ user }: HeaderBarProps) {
  const { theme, toggleTheme } = useTheme();
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [showTelegramFlow, setShowTelegramFlow] = useState(!user?.telegramLinked);
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [isTelegramOpen, setIsTelegramOpen] = useState(false);
  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleMarkAsRead = (id: number) => {
    setNotifications(
      notifications.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'absence':
        return '⏰';
      case 'justification':
        return '✓';
      case 'schedule':
        return '📅';
      default:
        return '📌';
    }
  };

  return (
    <header className="bg-card border-b border-border px-6 py-3 flex items-center justify-between gap-4 shadow-sm">
      {/* Left - Empty */}
      <div></div>

      {/* Right - Actions */}
      <div className="flex items-center gap-4">
        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 hover:bg-muted rounded-lg transition-colors"
          title={`Cambiar a modo ${theme === 'light' ? 'oscuro' : 'claro'}`}
        >
          {theme === 'light' ? (
            <Moon className="w-5 h-5 text-muted-foreground" />
          ) : (
            <Sun className="w-5 h-5 text-muted-foreground" />
          )}
        </button>

        {/* Notifications Bell */}
        <div className="relative">
          <button
            onClick={() => setIsNotificationOpen(!isNotificationOpen)}
            className="relative p-2 hover:bg-muted rounded-lg transition-colors"
          >
            <Bell className="w-5 h-5 text-foreground" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 bg-status-absent rounded-full"></span>
            )}
          </button>

          {/* Notifications Panel */}
          {isNotificationOpen && (
            <div className="absolute right-0 mt-2 w-80 bg-card border border-border rounded-lg shadow-xl z-50">
              <div className="p-4 border-b border-border flex items-center justify-between">
                <h3 className="font-semibold text-foreground">Notificaciones</h3>
                <button
                  onClick={() => setIsNotificationOpen(false)}
                  className="p-1 hover:bg-muted rounded transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="max-h-96 overflow-y-auto">
                {notifications.length === 0 ? (
                  <div className="p-8 text-center text-muted-foreground">
                    <p>No hay notificaciones</p>
                  </div>
                ) : (
                  notifications.map((notification) => (
                    <div
                      key={notification.id}
                      onClick={() => handleMarkAsRead(notification.id)}
                      className={`px-4 py-3 border-b border-border cursor-pointer hover:bg-muted transition-colors ${
                        !notification.read ? 'bg-secondary' : ''
                      }`}
                    >
                      <div className="flex gap-3">
                        <span className="text-xl">{getNotificationIcon(notification.type)}</span>
                        <div className="flex-1">
                          <p className="font-semibold text-sm text-foreground">{notification.title}</p>
                          <p className="text-xs text-muted-foreground mt-1">{notification.message}</p>
                          <p className="text-xs text-muted-foreground mt-1">{notification.timestamp}</p>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="p-3 border-t border-border">
                <Button
                  variant="outline"
                  className="w-full text-xs flex items-center justify-center gap-2 bg-transparent"
                >
                  <MessageCircle className="w-4 h-4" />
                  Ver todas
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Profile Menu */}
        <div className="relative">
          <button
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="flex items-center gap-2 px-3 py-2 hover:bg-muted rounded-lg transition-colors"
          >
            <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-sm">
              {user?.name.charAt(0).toUpperCase()}
            </div>
            <div className="hidden md:block text-left">
              <p className="text-sm font-semibold text-foreground">{user?.name}</p>
              <p className="text-xs text-muted-foreground">{user?.role === 'admin' ? 'Administrador' : 'Personal'}</p>
            </div>
          </button>

          {/* Profile Modal */}
          {isProfileOpen && (
            <Card className="absolute right-0 top-full mt-2 w-96 bg-card rounded-xl shadow-xl border-0 z-50 overflow-hidden">
              {/* Profile Header */}
              <div className="p-6 bg-secondary border-b border-border">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-lg">
                    {user?.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <p className="font-bold text-foreground">{user?.name}</p>
                    <p className="text-sm text-muted-foreground">{user?.email}</p>
                  </div>
                </div>
              </div>

              {/* Telegram Linking */}
              {showTelegramFlow ? (
                <div className="p-6 space-y-4">
                  <div className="bg-primary bg-opacity-10 border border-primary rounded-lg p-4">
                    <h4 className="font-bold text-foreground mb-2">Vincular Telegram (Obligatorio)</h4>
                    <p className="text-sm text-foreground mb-4">
                      Para recibir notificaciones automáticas, debes vincular tu cuenta de Telegram:
                    </p>
                    <ol className="space-y-2 text-sm text-foreground list-decimal list-inside">
                      <li>Abre Telegram y busca: <code className="bg-muted px-1 rounded font-mono">@UMSAAttendanceBot</code></li>
                      <li>Envía el comando: <code className="bg-muted px-1 rounded font-mono">/start</code></li>
                      <li>Copia tu ID de chat del mensaje del bot</li>
                      <li>Pégalo en el campo de abajo</li>
                    </ol>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-foreground">Tu ID de Telegram</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Ej: 123456789"
                        className="flex-1 px-3 py-2 bg-background text-foreground border border-border rounded-lg text-sm"
                      />
                      <Button className="bg-primary text-primary-foreground hover:bg-primary hover:opacity-90">
                        Vincular
                      </Button>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-6">
                  <div className="flex items-center gap-2 p-3 bg-green-500 bg-opacity-20 border border-green-500 rounded-lg">
                    <span className="text-sm font-semibold text-green-600">Telegram vinculado correctamente</span>
                  </div>
                </div>
              )}
            </Card>
          )}
        </div>
      </div>

      {/* Close on outside click */}
      {(isNotificationOpen || isProfileOpen) && (
        <div className="fixed inset-0 z-40" onClick={() => {
          setIsNotificationOpen(false);
          setIsProfileOpen(false);
        }}></div>
      )}
    </header>
  );
}
