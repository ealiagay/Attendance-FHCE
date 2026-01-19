'use client';

import React from "react"
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Goal as Owl } from 'lucide-react';

interface LoginPageProps {
  onLogin: (email: string, password: string) => void;
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [selectedRole, setSelectedRole] = useState(''); // Declare selectedRole and setSelectedRole

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    
    // Validate credentials
    if (!email || !password) {
      setError('Por favor completa todos los campos');
      setIsLoading(false);
      return;
    }

    // Simulate authentication delay
    setTimeout(() => {
      setIsLoading(false);
      onLogin(email, password);
    }, 500);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Dark with Pattern */}
      <div className="hidden md:flex md:w-1/2 bg-sidebar text-sidebar-foreground flex-col justify-center items-center px-8 relative overflow-hidden">
        {/* Decorative Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-64 h-64 rounded-full border-2 border-sidebar-primary"></div>
          <div className="absolute bottom-20 left-10 w-96 h-96 rounded-full border-2 border-sidebar-accent"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 text-center max-w-sm">
          <div className="w-24 h-24 bg-sidebar-primary rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Owl className="w-16 h-16 text-sidebar-primary-foreground" />
          </div>
          <h2 className="text-4xl font-bold mb-4 text-balance">Bienvenido a UMSA</h2>
          <p className="text-sidebar-accent-foreground text-lg leading-relaxed">
            Sistema de Gestión de Asistencia - Facultad de Humanidades y Ciencias de la Educación
          </p>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="w-full md:w-1/2 bg-background flex flex-col justify-center items-center px-6 md:px-12">
        {/* Mobile Logo */}
        <div className="md:hidden mb-8">
          <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Owl className="w-10 h-10 text-primary-foreground" />
          </div>
        </div>

        <div className="w-full max-w-sm">
          <h1 className="text-3xl font-bold text-foreground mb-2 text-center">Ingresar</h1>
          <p className="text-muted-foreground text-center mb-8">
            Usa tus credenciales para acceder al sistema
          </p>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                CI / Correo Electrónico
              </label>
              <Input
                id="email"
                type="email"
                placeholder="usuario@umsa.edu.bo"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="bg-card text-foreground border-border"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-foreground mb-2">
                Contraseña
              </label>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="bg-card text-foreground border-border"
              />
            </div>

            {error && (
              <div className="p-3 bg-destructive bg-opacity-20 border border-destructive rounded-lg text-destructive text-sm font-semibold">
                {error}
              </div>
            )}

            <div className="bg-secondary rounded-lg p-4 text-sm text-foreground space-y-1">
              <p className="font-semibold">Credenciales de Prueba:</p>
              <p>Admin: admin@gmail.com / 123456</p>
              <p>Personal: personal@gmail.com / 123456</p>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-primary text-primary-foreground hover:bg-primary hover:opacity-90 font-semibold py-2 rounded-xl"
            >
              {isLoading ? 'Ingresando...' : 'Ingresar'}
            </Button>
          </form>

          {/* Support Links */}
          <div className="mt-8 space-y-3 text-center text-sm">
            <div>
              <a href="#" className="text-primary hover:underline font-medium">
                ¿Olvidaste tu contraseña?
              </a>
            </div>
            <div className="pt-4 border-t border-border">
              <a href="#" className="text-primary hover:underline font-medium">
                Contactar a soporte
              </a>
            </div>
          </div>

          {/* Demo Info */}
          <div className="mt-8 p-4 bg-secondary rounded-xl border border-border">
            <p className="text-xs text-foreground font-semibold mb-2">Demo: Usa cualquier email y contraseña</p>
            <p className="text-xs text-muted-foreground">
              Este es un prototipo funcional. Ingresa con cualquier credencial para acceder al sistema.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
