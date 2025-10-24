import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AddUserPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user'); // Default role
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would typically send this data to a backend API
    console.log('New User Data:', { name, email, password, role });
    alert('Usuario agregado exitosamente!');
    navigate('/users'); // Redirect to users list after adding
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-3xl font-bold text-[#1E293B] mb-6">Agregar Nuevo Usuario</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Name */}
        <div>
          <label htmlFor="name" className="block text-[#1E293B] text-sm font-bold mb-2">
            Nombre Completo
          </label>
          <input
            type="text"
            id="name"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-[#1E293B] leading-tight focus:outline-none focus:shadow-outline bg-white border-gray-300"
            placeholder="Nombre del usuario"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        {/* Email */}
        <div>
          <label htmlFor="email" className="block text-[#1E293B] text-sm font-bold mb-2">
            Correo Electrónico
          </label>
          <input
            type="email"
            id="email"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-[#1E293B] leading-tight focus:outline-none focus:shadow-outline bg-white border-gray-300"
            placeholder="correo@ejemplo.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        {/* Password */}
        <div>
          <label htmlFor="password" className="block text-[#1E293B] text-sm font-bold mb-2">
            Contraseña
          </label>
          <input
            type="password"
            id="password"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-[#1E293B] leading-tight focus:outline-none focus:shadow-outline bg-white border-gray-300"
            placeholder="********"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        {/* Role Selection */}
        <div>
          <label htmlFor="role" className="block text-[#1E293B] text-sm font-bold mb-2">
            Rol
          </label>
          <select
            id="role"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-[#1E293B] leading-tight focus:outline-none focus:shadow-outline bg-white border-gray-300"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option value="user">Usuario</option>
            <option value="admin">Administrador</option>
            <option value="editor">Editor</option>
          </select>
        </div>

        <button
          type="submit"
          className="bg-[#3B82F6] hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
        >
          Agregar Usuario
        </button>
      </form>
    </div>
  );
};

export default AddUserPage;
