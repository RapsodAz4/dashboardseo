import React, { useState } from 'react'; // Import useState
import Header from './Header';
import Sidebar from './Sidebar';

const MainLayout = ({ children, onLogout }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // State for sidebar visibility

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="flex min-h-screen bg-[#F8FAFC]">
      <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} /> {/* Pass isOpen and toggleSidebar */}
      <div className="flex flex-col flex-1 overflow-hidden lg:ml-64"> {/* Added lg:ml-64 to push content */}
        <Header onLogout={onLogout} toggleSidebar={toggleSidebar} /> {/* Pass toggleSidebar to Header */}
        <main className="flex-1 p-6 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
