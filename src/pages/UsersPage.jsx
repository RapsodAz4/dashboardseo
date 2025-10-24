import React from 'react';
import UserTable from '@/components/dashboard/UserTable';

const UsersPage = () => {
  const users = [
    { id: 1, name: 'Juan Pérez', email: 'juan.perez@example.com', role: 'Admin' },
    { id: 2, name: 'María García', email: 'maria.garcia@example.com', role: 'Editor' },
    { id: 3, name: 'Carlos Ruiz', email: 'carlos.ruiz@example.com', role: 'Viewer' },
  ];

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-3xl font-bold text-[#1E293B] mb-6">Gestión de Usuarios</h2>
      <p className="text-[#1E293B] mb-4">Aquí se mostrará la tabla de usuarios y las opciones de gestión.</p>
      <UserTable users={users} />
    </div>
  );
};

export default UsersPage;
