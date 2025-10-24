import React, { useState } from 'react';

const SettingsPage = () => {
  const [name, setName] = useState('Usuario Ejemplo');
  const [email, setEmail] = useState('usuario@ejemplo.com');
  const [password, setPassword] = useState('');
  const [profilePicture, setProfilePicture] = useState(null);

  const handleNameChange = (e) => {
    setName(e.target.value);
  };

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
  };

  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
  };

  const handleProfilePictureChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setProfilePicture(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aquí se manejaría la lógica para guardar la configuración
    alert('Configuración guardada!');
    console.log({ name, email, password, profilePicture });
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-3xl font-bold text-[#1E293B] mb-6">Configuración</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Change Name */}
        <div>
          <label htmlFor="name" className="block text-[#1E293B] text-sm font-bold mb-2">
            Nombre
          </label>
          <input
            type="text"
            id="name"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-[#1E293B] leading-tight focus:outline-none focus:shadow-outline bg-white border-gray-300"
            value={name}
            onChange={handleNameChange}
          />
        </div>

        {/* Change Email */}
        <div>
          <label htmlFor="email" className="block text-[#1E293B] text-sm font-bold mb-2">
            Correo Electrónico
          </label>
          <input
            type="email"
            id="email"
            className="shadow appearance-none border rounded w-full py-2 px-3 text-[#1E293B] leading-tight focus:outline-none focus:shadow-outline bg-white border-gray-300"
            value={email}
            onChange={handleEmailChange}
          />
        </div>

        {/* Change Password */}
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
            onChange={handlePasswordChange}
          />
        </div>

        {/* Upload Profile Picture */}
        <div>
          <label htmlFor="profilePicture" className="block text-[#1E293B] text-sm font-bold mb-2">
            Foto de Perfil
          </label>
          <input
            type="file"
            id="profilePicture"
            accept="image/*"
            className="block w-full text-sm text-[#1E293B] file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#E0F2FE] file:text-[#3B82F6] hover:file:bg-[#BFDBFE]"
            onChange={handleProfilePictureChange}
          />
          {profilePicture && (
            <img src={profilePicture} alt="Profile" className="mt-4 w-24 h-24 rounded-full object-cover" />
          )}
        </div>

        <button
          type="submit"
          className="bg-[#3B82F6] hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
        >
          Guardar Cambios
        </button>
      </form>
    </div>
  );
};

export default SettingsPage;
