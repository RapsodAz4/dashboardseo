import React from 'react';
import Icon from '@/components/common/Icon';
import { useNavigate } from 'react-router-dom';

const Header = ({ onLogout, toggleSidebar }) => { // Receive toggleSidebar prop
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <header className="flex items-center justify-between p-6 bg-white shadow-sm">
      <div className="flex items-center">
        <button
          onClick={toggleSidebar}
          className="lg:hidden mr-4 p-2 rounded-md text-[#1E293B] hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
        >
          <Icon name="Menu" size={24} /> {/* Hamburger icon for mobile */}
        </button>
        <h1 className="text-2xl font-semibold text-[#1E293B]">Dashboard SEO</h1>
      </div>
      <div className="flex items-center space-x-4">
        {/* User avatar or menu will go here */}
        <Icon name="Bell" className="text-[#94A3B8]" />
        <Icon name="Settings" className="text-[#94A3B8]" />
        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-3 rounded text-xs"
        >
          Cerrar Sesión
        </button>
      </div>
    </header>
  );
};

export default Header;
