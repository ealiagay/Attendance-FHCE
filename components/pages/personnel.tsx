'use client';

import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, Edit2, Trash2, Search, Download, FileText, User } from 'lucide-react';

interface PersonnelDocument {
  id: number;
  type: string;
  name: string;
  uploadDate: string;
}

interface Personnel {
  id: number;
  ci: string;
  name: string;
  position: string;
  email: string;
  phone: string;
  role: string;
  documents: PersonnelDocument[];
}

const mockPersonnel: Personnel[] = [
  {
    id: 1,
    ci: '1234567',
    name: 'Dr. Juan García López',
    position: 'Docente',
    email: 'juan.garcia@umsa.edu.bo',
    phone: '+591 76123456',
    role: 'Docente',
    documents: [
      { id: 1, type: 'CI', name: 'CI - Juan García.pdf', uploadDate: '2024-01-10' },
      { id: 2, type: 'Título', name: 'Título Académico - Juan García.pdf', uploadDate: '2024-01-10' },
      { id: 3, type: 'Contrato', name: 'Contrato 2024 - Juan García.pdf', uploadDate: '2024-01-10' },
    ],
  },
  {
    id: 2,
    ci: '2345678',
    name: 'Dra. María Rodríguez',
    position: 'Docente',
    email: 'maria.rodriguez@umsa.edu.bo',
    phone: '+591 76234567',
    role: 'Docente',
    documents: [
      { id: 1, type: 'CI', name: 'CI - María Rodríguez.pdf', uploadDate: '2024-01-10' },
      { id: 2, type: 'Título', name: 'Título Académico - María Rodríguez.pdf', uploadDate: '2024-01-10' },
    ],
  },
  {
    id: 3,
    ci: '3456789',
    name: 'Lic. Carlos Mendoza',
    position: 'Administrativo',
    email: 'carlos.mendoza@umsa.edu.bo',
    phone: '+591 76345678',
    role: 'Secretaria',
    documents: [
      { id: 1, type: 'CI', name: 'CI - Carlos Mendoza.pdf', uploadDate: '2024-01-10' },
    ],
  },
];

interface PersonnelPageProps {
  userRole: 'admin' | 'personnel';
}

export default function PersonnelPage({ userRole }: PersonnelPageProps) {
  const [personnel, setPersonnel] = useState<Personnel[]>(mockPersonnel);
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [selectedPersonnel, setSelectedPersonnel] = useState<Personnel | null>(null);
  const [showProfile, setShowProfile] = useState(false);

  const filteredPersonnel = personnel.filter(
    (p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.ci.includes(searchTerm) ||
      p.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = (id: number) => {
    setPersonnel(personnel.filter((p) => p.id !== id));
  };

  const handleSelectPersonnel = (p: Personnel) => {
    setSelectedPersonnel(p);
    setShowProfile(true);
  };

  return (
    <div className="p-6 md:p-8 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">Gestión de Personal</h1>
          <p className="text-muted-foreground">Administra docentes, administrativos y otros miembros del personal</p>
        </div>
        {userRole === 'admin' && (
          <Button
            onClick={() => setShowForm(!showForm)}
            className="bg-primary text-primary-foreground hover:bg-primary hover:opacity-90 self-start md:self-auto flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Nuevo Personal
          </Button>
        )}
      </div>

      {/* New Personnel Form */}
      {showForm && userRole === 'admin' && (
        <Card className="p-6 bg-card rounded-2xl shadow-sm border-0">
          <h2 className="text-lg font-bold text-foreground mb-4">Agregar Nuevo Personal</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input placeholder="C.I." className="bg-background text-foreground border-border" />
            <Input placeholder="Nombre Completo" className="bg-background text-foreground border-border" />
            <Input placeholder="Puesto/Cargo" className="bg-background text-foreground border-border" />
            <select className="px-4 py-2 bg-background text-foreground border border-border rounded-lg">
              <option>Selecciona un rol</option>
              <option>Docente</option>
              <option>Secretaria</option>
              <option>Administrativo</option>
            </select>
            <Input placeholder="Email" type="email" className="bg-background text-foreground border-border" />
            <Input placeholder="Teléfono" className="bg-background text-foreground border-border" />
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

      {/* Personnel Table */}
      <Card className="p-6 bg-card rounded-2xl shadow-sm border-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-border">
                <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">C.I.</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">Nombre Completo</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">Puesto</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">Rol</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">Email</th>
                <th className="text-left py-3 px-4 font-semibold text-foreground text-sm">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filteredPersonnel.map((p) => (
                <tr key={p.id} className="border-b border-border hover:bg-secondary transition-colors">
                  <td className="py-4 px-4 text-foreground text-sm font-medium">{p.ci}</td>
                  <td className="py-4 px-4 text-foreground text-sm">{p.name}</td>
                  <td className="py-4 px-4 text-muted-foreground text-sm">{p.position}</td>
                  <td className="py-4 px-4 text-muted-foreground text-sm">
                    <span className="px-2 py-1 bg-primary bg-opacity-20 text-primary rounded-full text-xs font-semibold">
                      {p.role}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-muted-foreground text-sm">{p.email}</td>
                  <td className="py-4 px-4">
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleSelectPersonnel(p)}
                        className="bg-transparent border-primary text-primary hover:bg-primary hover:text-white p-2 flex items-center gap-1"
                      >
                        <User className="w-4 h-4" />
                        Ver Perfil
                      </Button>
                      {userRole === 'admin' && (
                        <>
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
                            onClick={() => handleDelete(p.id)}
                            className="bg-transparent border-status-absent text-status-absent hover:bg-status-absent hover:text-white p-2"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Personnel Profile Modal */}
      {showProfile && selectedPersonnel && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-2xl bg-card rounded-2xl shadow-xl max-h-96 overflow-y-auto">
            <div className="p-6 space-y-6">
              {/* Header */}
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-foreground">{selectedPersonnel.name}</h2>
                  <p className="text-muted-foreground">{selectedPersonnel.position}</p>
                </div>
                <button
                  onClick={() => setShowProfile(false)}
                  className="p-2 hover:bg-muted rounded-lg transition-colors"
                >
                  ✕
                </button>
              </div>

              {/* Personal Info */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-xs font-semibold text-muted-foreground mb-1">C.I.</p>
                  <p className="text-foreground">{selectedPersonnel.ci}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-muted-foreground mb-1">Rol</p>
                  <p className="text-foreground">{selectedPersonnel.role}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-muted-foreground mb-1">Email</p>
                  <p className="text-foreground text-sm break-all">{selectedPersonnel.email}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-muted-foreground mb-1">Teléfono</p>
                  <p className="text-foreground">{selectedPersonnel.phone}</p>
                </div>
              </div>

              {/* Digital Expedient Section */}
              <div className="border-t border-border pt-6">
                <h3 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Expediente Digital
                </h3>

                <div className="space-y-2">
                  {selectedPersonnel.documents.length === 0 ? (
                    <p className="text-muted-foreground text-sm">No hay documentos en el expediente</p>
                  ) : (
                    selectedPersonnel.documents.map((doc) => (
                      <div
                        key={doc.id}
                        className="flex items-center justify-between p-3 bg-muted rounded-lg hover:bg-muted hover:bg-opacity-75 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <FileText className="w-5 h-5 text-primary" />
                          <div>
                            <p className="text-sm font-semibold text-foreground">{doc.type}</p>
                            <p className="text-xs text-muted-foreground">{doc.name}</p>
                            <p className="text-xs text-muted-foreground">Cargado: {doc.uploadDate}</p>
                          </div>
                        </div>
                        <Button
                          size="sm"
                          variant="outline"
                          className="bg-transparent border-primary text-primary hover:bg-primary hover:text-white flex items-center gap-1"
                        >
                          <Download className="w-4 h-4" />
                          Descargar
                        </Button>
                      </div>
                    ))
                  )}
                </div>

                {userRole === 'admin' && (
                  <div className="mt-4 p-3 border-2 border-dashed border-border rounded-lg text-center">
                    <Button className="bg-primary text-primary-foreground hover:bg-primary hover:opacity-90">
                      + Agregar Documento
                    </Button>
                  </div>
                )}
              </div>

              {/* Close Button */}
              <div className="flex gap-3 pt-4 border-t border-border">
                <Button
                  onClick={() => setShowProfile(false)}
                  variant="outline"
                  className="flex-1 bg-transparent border-border text-foreground hover:bg-muted"
                >
                  Cerrar
                </Button>
                {userRole === 'admin' && (
                  <Button className="flex-1 bg-primary text-primary-foreground hover:bg-primary hover:opacity-90">
                    Editar Personal
                  </Button>
                )}
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
