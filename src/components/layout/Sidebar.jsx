import React from 'react';
import { NavLink } from 'react-router-dom';
import Icon from '@/components/common/Icon'; // Import Icon component

const Sidebar = ({ isOpen, toggleSidebar }) => { // Receive isOpen and toggleSidebar props
  const linkClasses = "flex items-center py-2.5 px-4 rounded transition duration-200 hover:bg-gray-700";
  const activeLinkClasses = "bg-gray-700";
  const iconBaseClasses = "mr-3 text-blue-400"; // Default icon color

  const navItems = [
    { to: '/', name: 'Dashboard', iconName: 'LayoutDashboard' },
    { to: '/users', name: 'Users', iconName: 'Users' },
    { to: '/users/add', name: 'Add User', iconName: 'UserPlus' },
    { to: '/settings', name: 'Settings', iconName: 'Settings' },
    { to: '/charts-reports', name: 'Charts & Reports', iconName: 'BarChart' },
    { to: '/seo-tools', name: 'SEO Tools', iconName: 'Search' },
    { to: '/calendar', name: 'Calendar', iconName: 'Calendar' },
  ];

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={toggleSidebar}
        ></div>
      )}

      <div
        className={`fixed inset-y-0 left-0 w-64 bg-gray-800 text-white h-screen p-4 flex flex-col transform ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } lg:translate-x-0 transition-transform duration-300 ease-in-out z-40`}
      >
        <h2 className="text-2xl font-bold mb-10">DashboardSEO</h2>
        <nav className="flex-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `${linkClasses} ${isActive ? activeLinkClasses : ''}`}
              onClick={toggleSidebar}
            >
              <Icon name={item.iconName} className={iconBaseClasses} />
              {item.name}
            </NavLink>
          ))}
        </nav>
      </div>
    </>
  );
};

export default Sidebar;
