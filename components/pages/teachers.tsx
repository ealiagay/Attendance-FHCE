'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, Edit2, Trash2, Search } from 'lucide-react';

interface Teacher {
  id: number;
  ci: string;
  name: string;
  major: string;
  email: string;
  phone: string;
}

const mockTeachers: Teacher[] = [
  {
    id: 1,
    ci: '1234567',
    name: 'Dr. Juan García López',
    major: 'Filología',
    email: 'juan.garcia@umsa.edu.bo',
    phone: '+591 76123456',
  },
  {
    id: 2,
    ci: '2345678',
    name: 'Dra. María Rodríguez',
    major: 'Psicología',
    email: 'maria.rodriguez@umsa.edu.bo',
    phone: '+591 76234567',
  },
  {
    id: 3,
    ci: '3456789',
    name: 'Prof. Carlos Mendoza',
    major: 'Pedagogía',
    email: 'carlos.mendoza@umsa.edu.bo',
    phone: '+591 76345678',
  },
];

export default function TeachersPage() {
  const [teachers, setTeachers] = useState<Teacher[]>(mockTeachers);
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);

  const filteredTeachers = teachers.filter(
    (teacher) =>
      teacher.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      teacher.ci.includes(searchTerm) ||
      teacher.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (id: number) => {
    setTeachers(teachers.filter((t) => t.id !== id));
  };

  return (
    <div className="p-6 md:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Gestión de Docentes</h1>
          <p className="text-muted-foreground">Administra los docentes del sistema</p>
        </div>
        <Button
          onClick={() => setShowForm(!showForm)}
          className="bg-primary text-primary-foreground hover:bg-primary hover:opacity-90 self-start md:self-auto flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Nuevo Docente
        </Button>
      </div>

      {/* New Teacher Form */}
      {showForm && (
        <Card className="p-6 bg-card rounded-2xl shadow-sm border-0">
          <h2 className="text-lg font-bold text-foreground mb-4">Crear Nuevo Docente</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input placeholder="C.I." className="bg-background text-foreground border-border" />
            <Input placeholder="Nombre Completo" className="bg-background text-foreground border-border" />
            <Input placeholder="Carrera/Departamento" className="bg-background text-foreground border-border" />
            <Input placeholder="Email" type="email" className="bg-background text-foreground border-border" />
            <Input placeholder="Teléfono" className="bg-background text-foreground border-border" />
            <Input placeholder="Dirección" className="bg-background text-foreground border-border" />
          </div>
          <div className="flex gap-3 mt-6">
            <Button className="bg-primary text-primary-foreground hover:bg-primary hover:opacity-90">
              Guardar
            </Button>
            <Button
              onClick={() => setShowForm(false)}
              variant="outline"
              className="bg-transparent border-border text-foreground"
            >
              Cancelar
            </Button>
          </div>
        </Card>
      )}

      {/* Search and Filters */}
      <Card className="p-4 bg-card rounded-2xl shadow-sm border-0">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Buscar por nombre, C.I. o email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 bg-background text-foreground border-border"
            />
          </div>
          <Button variant="outline" className="bg-transparent border-border text-foreground">
            Filtrar
          </Button>
        </div>
      </Card>

      {/* Teachers Table */}
      <Card className="p-6 bg-card rounded-2xl shadow-sm border-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-border">
                <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">C.I.</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">Nombre Completo</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">Carrera</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">Email</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">Teléfono</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredTeachers.map((teacher, idx) => (
                <tr key={teacher.id} className={`border-b border-border hover:bg-secondary transition-colors`}>
                  <td className="py-4 px-4 text-foreground text-sm font-medium">{teacher.ci}</td>
                  <td className="py-4 px-4 text-foreground text-sm">{teacher.name}</td>
                  <td className="py-4 px-4 text-muted-foreground text-sm">{teacher.major}</td>
                  <td className="py-4 px-4 text-muted-foreground text-sm">{teacher.email}</td>
                  <td className="py-4 px-4 text-muted-foreground text-sm">{teacher.phone}</td>
                  <td className="py-4 px-4">
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        className="bg-transparent border-border text-foreground hover:bg-secondary p-2"
                      >
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleDelete(teacher.id)}
                        className="bg-transparent border-status-absent text-status-absent hover:bg-status-absent hover:text-white p-2"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Permissions & Roles Section */}
      <div>
        <h2 className="text-xl font-bold text-foreground mb-4">Roles y Permisos</h2>
        <Card className="p-6 bg-card rounded-2xl shadow-sm border-0">
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-foreground mb-3">Roles Disponibles</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {['Admin', 'Docente', 'Secretaria'].map((role) => (
                  <div key={role} className="p-4 border-2 border-border rounded-xl hover:border-primary transition-colors">
                    <h4 className="font-semibold text-foreground mb-2">{role}</h4>
                    <p className="text-xs text-muted-foreground mb-3">Descripción del rol y permisos</p>
                    <Button
                      size="sm"
                      variant="outline"
                      className="w-full bg-transparent border-border text-foreground"
                    >
                      Configurar Permisos
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
